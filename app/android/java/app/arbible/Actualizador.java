package app.arbible;

import android.app.Activity;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageInstaller;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.webkit.JavascriptInterface;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Busca versiones nuevas en las publicaciones de GitHub de la app. Solo pregunta "cual es la ultima version": no manda nada de la persona.
 * Nunca baja ni instala sin que la persona lo pida, y Android vuelve a preguntar antes de instalar.
 */
class Actualizador {
    static final String REPO = "https://github.com/GaelCMora/ARBible/releases/";
    private static final String FICHA = REPO + "latest/download/version.json";
    private static final long CADA = 15 * 60 * 1000L; // entre una pregunta y otra, si la persona abre y cierra la app seguido

    interface Aviso { void va(String tipo, String datos); }

    private static volatile Actualizador vivo; // para el resultado de la instalacion
    private final Activity app;
    private final Aviso aviso;
    private final SharedPreferences notas;
    private final ExecutorService aparte = Executors.newSingleThreadExecutor();
    private volatile JSONObject nueva;
    private volatile boolean bajando;

    Actualizador(Activity app, SharedPreferences notas, Aviso aviso) {
        this.app = app;
        this.notas = notas;
        this.aviso = aviso;
        vivo = this;
        borrar(); // lo que haya quedado de una actualizacion anterior
    }

    @JavascriptInterface
    public String version() {
        try { return app.getPackageManager().getPackageInfo(app.getPackageName(), 0).versionName + (completa() ? "" : " ligera"); } catch (Exception e) { return ""; }
    }

    @JavascriptInterface
    public boolean avisa() { return notas.getBoolean("avisa", true); }

    @JavascriptInterface
    public void avisar(boolean si) { notas.edit().putBoolean("avisa", si).apply(); }

    /** aMano: la persona toco "Buscar". Si no, al abrir la app o regresar a ella, y solo si dejo encendidos los avisos. */
    @JavascriptInterface
    public void buscar(boolean aMano) {
        if (bajando || (!aMano && (!avisa() || System.currentTimeMillis() - notas.getLong("busque", 0) < CADA))) return;
        aparte.execute(() -> {
            try {
                if (bajando) return;
                JSONObject f = new JSONObject(new String(leer(FICHA), "UTF-8")), mia = f.getJSONObject(completa() ? "completa" : "ligera");
                notas.edit().putLong("busque", System.currentTimeMillis()).apply();
                if (f.getLong("codigo") <= codigo()) { if (aMano) aviso.va("al-dia", "{}"); return; }
                if (!direccionBuena(mia.getString("url"))) throw new IOException("direccion rara");
                nueva = mia;
                aviso.va("hay", new JSONObject().put("version", f.getString("version")).put("mb", Math.round(mia.getLong("bytes") / 1e6)).put("novedades", f.optString("novedades")).toString());
            } catch (Exception e) {
                if (aMano) aviso.va("error", "{\"que\":\"No se pudo consultar GitHub. Revisa tu internet e intenta otra vez.\"}");
            }
        });
    }

    /** Baja el archivo, comprueba que sea exactamente el publicado y se lo entrega al instalador de Android. */
    @JavascriptInterface
    public void actualizar() {
        final JSONObject f = nueva;
        if (f == null || bajando) return;
        if (!app.getPackageManager().canRequestPackageInstalls()) { // Android pide este permiso una sola vez
            aviso.va("permiso", "{}");
            app.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + app.getPackageName())));
            return;
        }
        bajando = true;
        aparte.execute(() -> {
            File a = archivo();
            try {
                bajar(f.getString("url"), a, f.getLong("bytes"));
                if (!huella(a).equalsIgnoreCase(f.getString("sha256"))) throw new IOException("El archivo llegó dañado. Intenta otra vez.");
                PackageInfo p = app.getPackageManager().getPackageArchiveInfo(a.getPath(), 0);
                if (p == null || !p.packageName.equals(app.getPackageName())) throw new IOException("El archivo no es de AR Bible.");
                aviso.va("instalando", "{}");
                entregar(a);
            } catch (Exception e) {
                borrar();
                String m = e.getMessage();
                fallo(m != null && m.startsWith("El archivo") ? m : "Se cortó la descarga. Intenta otra vez.");
            } finally {
                bajando = false;
            }
        });
    }

    private void fallo(String que) {
        try { aviso.va("error", new JSONObject().put("que", que).toString()); } catch (Exception e) { /* no pasa */ }
    }

    private boolean completa() { try { app.getAssets().open("voz/tts.json").close(); return true; } catch (IOException e) { return false; } }

    private long codigo() throws Exception {
        PackageInfo p = app.getPackageManager().getPackageInfo(app.getPackageName(), 0);
        return Build.VERSION.SDK_INT >= 28 ? p.getLongVersionCode() : p.versionCode;
    }

    static boolean direccionBuena(String u) { return u.startsWith(REPO + "download/") && u.endsWith(".apk") && !u.contains("..") && !u.contains("@"); }

    private File archivo() { return new File(app.getCacheDir(), "nueva.apk"); }

    private void borrar() { archivo().delete(); }

    private static HttpURLConnection abrir(String u) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(u).openConnection();
        c.setConnectTimeout(12000);
        c.setReadTimeout(20000);
        c.setUseCaches(false);
        c.setRequestProperty("User-Agent", "ARBible"); // ni modelo de celular ni ningun otro dato
        if (c.getResponseCode() != 200) { c.disconnect(); throw new IOException("respuesta " + c.getResponseCode()); }
        return c;
    }

    private static byte[] leer(String u) throws IOException {
        HttpURLConnection c = abrir(u);
        try (InputStream i = c.getInputStream()) {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[4096];
            for (int n; (n = i.read(b)) > 0 && o.size() < 65536; ) o.write(b, 0, n);
            return o.toByteArray();
        } finally { c.disconnect(); }
    }

    private void bajar(String u, File a, long total) throws IOException {
        HttpURLConnection c = abrir(u);
        try (InputStream i = c.getInputStream(); OutputStream o = new FileOutputStream(a)) {
            byte[] b = new byte[65536];
            long van = 0;
            int dicho = -1;
            for (int n; (n = i.read(b)) > 0; ) {
                o.write(b, 0, n);
                van += n;
                if (van > total) throw new IOException("El archivo no coincide con el publicado.");
                int p = (int) (van * 100 / total);
                if (p != dicho) { dicho = p; aviso.va("baja", "{\"p\":" + p + "}"); }
            }
        } finally { c.disconnect(); }
    }

    static String huella(File a) throws Exception {
        MessageDigest m = MessageDigest.getInstance("SHA-256");
        try (InputStream i = new FileInputStream(a)) { byte[] b = new byte[65536]; for (int n; (n = i.read(b)) > 0; ) m.update(b, 0, n); }
        StringBuilder s = new StringBuilder();
        for (byte x : m.digest()) s.append(String.format("%02x", x));
        return s.toString();
    }

    private void entregar(File a) throws IOException {
        PackageInstaller in = app.getPackageManager().getPackageInstaller();
        PackageInstaller.SessionParams p = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
        p.setAppPackageName(app.getPackageName());
        p.setSize(a.length());
        int id = in.createSession(p);
        try (PackageInstaller.Session s = in.openSession(id)) {
            try (InputStream i = new FileInputStream(a); OutputStream o = s.openWrite("app", 0, a.length())) {
                byte[] b = new byte[65536];
                for (int n; (n = i.read(b)) > 0; ) o.write(b, 0, n);
                s.fsync(o);
            }
            Intent i = new Intent(app, Resultado.class);
            s.commit(PendingIntent.getBroadcast(app, id, i, PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0)).getIntentSender());
        }
        borrar();
    }

    /** Lo que contesta Android al instalar. No esta abierto a otras apps. */
    public static class Resultado extends BroadcastReceiver {
        @Override
        public void onReceive(Context c, Intent i) {
            Actualizador u = vivo;
            int r = i.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
            if (u == null || r == PackageInstaller.STATUS_SUCCESS) return;
            if (r == PackageInstaller.STATUS_PENDING_USER_ACTION) {
                Intent pregunta = i.getParcelableExtra(Intent.EXTRA_INTENT);
                if (pregunta != null) u.app.startActivity(pregunta);
            } else if (r == PackageInstaller.STATUS_FAILURE_ABORTED) u.aviso.va("cancelada", "{}");
            else u.fallo("Android no la instaló: " + i.getStringExtra(PackageInstaller.EXTRA_STATUS_MESSAGE));
        }
    }

    void cerrar() { if (vivo == this) vivo = null; aparte.shutdownNow(); }
}
