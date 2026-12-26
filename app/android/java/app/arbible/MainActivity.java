package app.arbible;

import android.Manifest;
import android.app.Activity;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.content.pm.ActivityInfo;
import android.graphics.Insets;
import android.graphics.Point;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.util.Base64;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import com.google.mlkit.vision.common.InputImage;
import com.google.mlkit.vision.text.Text;
import com.google.mlkit.vision.text.TextRecognition;
import com.google.mlkit.vision.text.TextRecognizer;
import com.google.mlkit.vision.text.latin.TextRecognizerOptions;

import org.json.JSONArray;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.Collections;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** Muestra la app (assets/web) a pantalla completa y le presta la voz del telefono. */
public class MainActivity extends Activity {
    private static final String SITIO = "appassets.androidplatform.net"; // direccion reservada para archivos internos
    private WebView web;
    private TextToSpeech voz;
    private volatile boolean vozLista;
    private VozNeural neural;
    private Actualizador novedades;
    private TextRecognizer lector;
    private final ExecutorService aparte = Executors.newSingleThreadExecutor();
    private PermissionRequest pedido; // la pagina espera la camara mientras la persona responde

    @Override
    protected void onCreate(Bundle estado) {
        super.onCreate(estado);
        web = new WebView(this);
        web.setBackgroundColor(0xFF000000);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        s.setBlockNetworkLoads(true); // la pagina vive dentro de la app: nunca carga nada de internet
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
        web.setWebViewClient(new Archivos());
        web.setWebChromeClient(new Camara());
        web.addJavascriptInterface(new Puente(), "VozNativa");
        lector = TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS);
        web.addJavascriptInterface(new PuenteLector(), "LectorNativo");
        novedades = new Actualizador(this, getPreferences(MODE_PRIVATE), (tipo, datos) -> runOnUiThread(() -> web.evaluateJavascript("window.actualiza&&actualiza(" + org.json.JSONObject.quote(tipo) + "," + datos + ")", null)));
        web.addJavascriptInterface(novedades, "Actualiza");
        pantallaCompleta();
        prepararVoz();
        android.app.ActivityManager.MemoryInfo memoria = new android.app.ActivityManager.MemoryInfo();
        ((android.app.ActivityManager) getSystemService(ACTIVITY_SERVICE)).getMemoryInfo(memoria);
        neural = new VozNeural(memoria.totalMem > 3_600_000_000L ? getAssets() : null, // con poca memoria habla la voz del telefono
                getPreferences(MODE_PRIVATE).getInt("voz", 0), getPreferences(MODE_PRIVATE), (tipo, id, n) -> avisar(tipo, String.valueOf(id), n));
        web.loadUrl("https://" + SITIO + "/web/index.html");
    }

    /** La camara ocupa toda la pantalla; la pagina recibe cuanto debe dejar libre arriba y abajo. */
    private void pantallaCompleta() {
        setContentView(web);
        if (Build.VERSION.SDK_INT < 30) {
            web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
            return;
        }
        getWindow().setDecorFitsSystemWindows(false);
        WindowManager.LayoutParams p = getWindow().getAttributes();
        p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS;
        getWindow().setAttributes(p);
        WindowInsetsController c = web.getWindowInsetsController();
        if (c != null) {
            c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            c.hide(WindowInsets.Type.systemBars());
        }
        web.setOnApplyWindowInsetsListener((v, in) -> {
            Insets i = in.getInsets(WindowInsets.Type.displayCutout());
            float d = getResources().getDisplayMetrics().density;
            arriba = Math.round(i.top / d);
            abajo = Math.round(i.bottom / d);
            izquierda = Math.round(i.left / d);
            derecha = Math.round(i.right / d);
            margenes();
            return WindowInsets.CONSUMED;
        });
    }

    private int arriba, abajo, izquierda, derecha;

    private void margenes() {
        String s = "(d=>{d.setProperty('--arriba','" + arriba + "px');d.setProperty('--abajo','" + abajo + "px');d.setProperty('--izquierda','" + izquierda + "px');d.setProperty('--derecha','" + derecha + "px')})(document.documentElement.style)";
        web.evaluateJavascript(s, null);
    }

    private void prepararVoz() {
        voz = new TextToSpeech(this, r -> {
            if (r != TextToSpeech.SUCCESS) return;
            for (String l : new String[]{"es-MX", "es-US", "es-ES", "es"}) {
                Locale lugar = Locale.forLanguageTag(l);
                if (voz.isLanguageAvailable(lugar) >= TextToSpeech.LANG_AVAILABLE) {
                    voz.setLanguage(lugar);
                    vozLista = true;
                    break;
                }
            }
        });
        voz.setSpeechRate(1.04f);
        voz.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override public void onStart(String id) { avisar("inicio", id, 0); }
            @Override public void onDone(String id) { avisar("fin", id, 0); }
            @Override public void onError(String id) { avisar("error", id, 0); }
            @Override public void onRangeStart(String id, int desde, int hasta, int cuadro) { avisar("palabra", id, desde); }
        });
    }

    private void avisar(String tipo, String id, int n) {
        web.post(() -> web.evaluateJavascript("window.vozEvento&&vozEvento('" + tipo + "'," + id + "," + n + ")", null));
    }

    /** Lo que la historia puede pedirle al telefono. */
    private class Puente {
        @JavascriptInterface
        public void hablar(String texto, int id, double tono) {
            if (neural.lista()) { neural.hablar(texto, id, tono < .9); return; }
            if (!vozLista) { avisar("error", String.valueOf(id), 0); return; } // sin voz en español: la historia sigue con su reloj
            voz.setPitch((float) tono);
            voz.speak(texto, TextToSpeech.QUEUE_FLUSH, null, String.valueOf(id));
        }

        @JavascriptInterface
        public void callar() { neural.callar(); if (voz != null) voz.stop(); }

        @JavascriptInterface
        public void preparar(String texto) { neural.preparar(texto); }

        @JavascriptInterface
        public int cualVoz() { return neural.lista() ? getPreferences(MODE_PRIVATE).getInt("voz", 0) : -1; }

        @JavascriptInterface
        public void elegirVoz(int v) { neural.elegir(v); getPreferences(MODE_PRIVATE).edit().putInt("voz", v).apply(); }

        /** 0 = gira sola, 1 = vertical, 2 = horizontal */
        @JavascriptInterface
        public void girar(int modo) {
            runOnUiThread(() -> setRequestedOrientation(modo == 1 ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT : modo == 2 ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE : ActivityInfo.SCREEN_ORIENTATION_FULL_USER));
        }

        @JavascriptInterface
        public void pantalla(boolean encendida) {
            runOnUiThread(() -> {
                if (encendida) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }
    }

    /** La pagina pide la camara; Android le pregunta a la persona. */
    private class Camara extends WebChromeClient {
        @Override
        public void onPermissionRequest(PermissionRequest p) {
            boolean soloCamara = p.getResources().length == 1 && PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(p.getResources()[0]);
            if (!soloCamara || !SITIO.equals(p.getOrigin().getHost())) { p.deny(); return; }
            if (checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) { p.grant(p.getResources()); return; }
            pedido = p;
            requestPermissions(new String[]{Manifest.permission.CAMERA}, 1);
        }
    }

    @Override
    public void onRequestPermissionsResult(int codigo, String[] permisos, int[] r) {
        super.onRequestPermissionsResult(codigo, permisos, r);
        if (pedido == null) return;
        if (r.length > 0 && r[0] == PackageManager.PERMISSION_GRANTED) pedido.grant(pedido.getResources()); else pedido.deny();
        pedido = null;
    }

    /** Lee el texto de una foto con ML Kit, dentro del telefono. Responde a la pagina con cada palabra y sus cuatro esquinas. */
    private class PuenteLector {
        @JavascriptInterface
        public void leer(String jpeg, int id) {
            aparte.execute(() -> {
                byte[] b = Base64.decode(jpeg, Base64.DEFAULT);
                Bitmap foto = BitmapFactory.decodeByteArray(b, 0, b.length);
                if (foto == null) { responder(id, "[]"); return; }
                lector.process(InputImage.fromBitmap(foto, 0))
                        .addOnSuccessListener(aparte, t -> responder(id, enLista(t)))
                        .addOnFailureListener(aparte, e -> responder(id, "[]"));
            });
        }

        private String enLista(Text texto) {
            JSONArray lineas = new JSONArray();
            for (Text.TextBlock bloque : texto.getTextBlocks()) for (Text.Line linea : bloque.getLines()) {
                JSONArray palabras = new JSONArray();
                for (Text.Element e : linea.getElements()) {
                    Point[] p = e.getCornerPoints();
                    if (p == null || p.length < 4) continue;
                    JSONArray w = new JSONArray().put(e.getText());
                    for (int k = 0; k < 4; k++) w.put(p[k].x).put(p[k].y);
                    palabras.put(w);
                }
                if (palabras.length() > 0) lineas.put(palabras);
            }
            return lineas.toString();
        }

        private void responder(int id, String json) {
            web.post(() -> web.evaluateJavascript("window.lectorEvento&&lectorEvento(" + id + "," + org.json.JSONObject.quote(json) + ")", null));
        }
    }

    /** Entrega los archivos    /** Entrega los archivos de la app; no deja salir ninguna peticion a internet. */
    private class Archivos extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest p) {
            Uri u = p.getUrl();
            String ruta = u.getPath();
            if (SITIO.equals(u.getHost()) && ruta != null && ruta.startsWith("/web/") && !ruta.contains("..")) {
                try {
                    return new WebResourceResponse(tipo(ruta), "utf-8", getAssets().open(ruta.substring(1)));
                } catch (IOException e) { /* no existe: 404 */ }
            }
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest p) { return !SITIO.equals(p.getUrl().getHost()); }

        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { recreate(); return true; }

        private String tipo(String r) {
            if (r.endsWith(".html")) return "text/html";
            if (r.endsWith(".js")) return "text/javascript";
            if (r.endsWith(".css")) return "text/css";
            if (r.endsWith(".woff2")) return "font/woff2";
            if (r.endsWith(".png")) return "image/png";
            if (r.endsWith(".txt")) return "text/plain";
            return "application/octet-stream";
        }
    }

    @Override
    protected void onStop() { neural.callar(); if (voz != null) voz.stop(); super.onStop(); }

    @Override
    protected void onDestroy() {
        if (voz != null) voz.shutdown();
        novedades.cerrar();
        neural.cerrar();
        lector.close();
        aparte.shutdown();
        web.destroy();
        super.onDestroy();
    }
}
