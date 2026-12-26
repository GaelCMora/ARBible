package app.arbible;

import android.content.SharedPreferences;
import android.content.res.AssetManager;
import android.media.AudioAttributes;
import android.media.AudioFormat;
import android.media.AudioTrack;
import android.media.PlaybackParams;

import com.k2fsa.sherpa.onnx.GeneratedAudio;
import com.k2fsa.sherpa.onnx.GenerationConfig;
import com.k2fsa.sherpa.onnx.OfflineTts;
import com.k2fsa.sherpa.onnx.OfflineTtsConfig;
import com.k2fsa.sherpa.onnx.OfflineTtsModelConfig;
import com.k2fsa.sherpa.onnx.OfflineTtsSupertonicModelConfig;

import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

/** Voz natural (Supertonic 3) que se genera dentro del telefono. Va por frases y avisa que letra suena en cada momento. */
class VozNeural {
    interface Aviso { void va(String tipo, int id, int n); }

    private static final class Frase { final String t; final int i; final float pausa; Frase(String t, int i, float pausa) { this.t = t; this.i = i; this.pausa = pausa; } }

    private final Aviso aviso;
    private final ExecutorService genera = Executors.newSingleThreadExecutor(), toca = Executors.newSingleThreadExecutor();
    private final Map<String, Future<float[]>> hechas = Collections.synchronizedMap(new LinkedHashMap<String, Future<float[]>>(32, .75f, true) {
        @Override protected boolean removeEldestEntry(Map.Entry<String, Future<float[]>> e) { return size() > 24; }
    });
    private OfflineTts motor;
    private int hz = 44100;
    private volatile boolean lista;
    private volatile int turno, voz;

    /** cuenta: si el motor tumbara la app al cargar, a la segunda vez se deja de intentar y habla la voz del telefono. */
    VozNeural(AssetManager archivos, int voz, SharedPreferences cuenta, Aviso aviso) {
        this.aviso = aviso;
        this.voz = voz;
        genera.execute(() -> {
            if (archivos == null) return;
            try { archivos.open("voz/tts.json").close(); } catch (java.io.IOException e) { return; } // version ligera: viene sin esta voz
            int fallos = cuenta.getInt("voz-fallos", 0);
            if (fallos >= 2) return;
            cuenta.edit().putInt("voz-fallos", fallos + 1).commit();
            try {
                OfflineTtsSupertonicModelConfig s = new OfflineTtsSupertonicModelConfig("voz/duration_predictor.int8.onnx", "voz/text_encoder.int8.onnx",
                        "voz/vector_estimator.int8.onnx", "voz/vocoder.int8.onnx", "voz/tts.json", "voz/unicode_indexer.bin", "voz/voice.bin");
                OfflineTtsModelConfig m = new OfflineTtsModelConfig();
                m.setSupertonic(s);
                m.setNumThreads(4);
                OfflineTtsConfig c = new OfflineTtsConfig();
                c.setModel(m);
                motor = new OfflineTts(archivos, c);
                hz = motor.sampleRate();
                generar("Hola.", voz);
                lista = true;
                cuenta.edit().putInt("voz-fallos", 0).apply();
            } catch (Throwable e) {
                android.util.Log.e("ARBible", "sin voz neural", e); // se usa la voz del telefono
            }
        });
    }

    boolean lista() { return lista; }

    void elegir(int v) { voz = v; }

    /** Adelanta el trabajo: el versiculo que sigue queda listo mientras suena este. */
    void preparar(String texto) { if (lista) for (Frase f : partir(texto)) pedir(f.t); }

    void callar() { turno++; }

    void hablar(String texto, int id, boolean grave) {
        final int mio = ++turno;
        final List<Frase> frases = partir(texto);
        olvidar(frases);
        for (Frase f : frases) pedir(f.t);
        toca.execute(() -> {
            if (mio != turno) return;
            AudioTrack pista = new AudioTrack.Builder()
                    .setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build())
                    .setAudioFormat(new AudioFormat.Builder().setEncoding(AudioFormat.ENCODING_PCM_FLOAT).setSampleRate(hz).setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build())
                    .setBufferSizeInBytes(Math.max(hz, AudioTrack.getMinBufferSize(hz, AudioFormat.CHANNEL_OUT_MONO, AudioFormat.ENCODING_PCM_FLOAT))).setTransferMode(AudioTrack.MODE_STREAM).build();
            try {
                if (grave) pista.setPlaybackParams(new PlaybackParams().setPitch(.8f).setSpeed(.95f));
                pista.play();
                List<long[]> marcas = new ArrayList<>(); // [muestra, letra]
                long escrito = 0;
                int dicha = 0, bloque = hz / 25;
                boolean empezo = false;
                for (Frase f : frases) {
                    float[] a;
                    try { a = pedir(f.t).get(); } catch (Exception e) { a = new float[0]; }
                    if (mio != turno) return;
                    if (!empezo) { empezo = true; aviso.va("inicio", id, 0); }
                    marcar(f, a.length, escrito, marcas);
                    float[] b = java.util.Arrays.copyOf(a, a.length + (int) (hz * f.pausa));
                    for (int i = 0; i < b.length; i += bloque) {
                        pista.write(b, i, Math.min(bloque, b.length - i), AudioTrack.WRITE_BLOCKING);
                        dicha = avisar(pista, marcas, dicha, id);
                        if (mio != turno) return;
                    }
                    escrito += b.length;
                }
                long tope = System.currentTimeMillis() + 3000;
                while (mio == turno && System.currentTimeMillis() < tope && (pista.getPlaybackHeadPosition() & 0xFFFFFFFFL) < escrito - bloque) { dicha = avisar(pista, marcas, dicha, id); Thread.sleep(25); }
                if (mio == turno) aviso.va("fin", id, 0);
            } catch (Exception e) {
                if (mio == turno) aviso.va("error", id, 0);
            } finally {
                pista.pause();
                pista.flush();
                pista.release();
            }
        });
    }

    private int avisar(AudioTrack pista, List<long[]> marcas, int dicha, int id) {
        long ya = pista.getPlaybackHeadPosition() & 0xFFFFFFFFL;
        while (dicha < marcas.size() && marcas.get(dicha)[0] <= ya) aviso.va("palabra", id, (int) marcas.get(dicha++)[1]);
        return dicha;
    }

    /** Reparte la duracion de la frase entre sus palabras: las largas tardan mas, y tras una coma hay un respiro. */
    private void marcar(Frase f, int muestras, long desde, List<long[]> marcas) {
        String[] p = f.t.split(" ", -1);
        float total = 0, va = 0;
        float[] peso = new float[p.length];
        for (int k = 0; k < p.length; k++) { peso[k] = p[k].isEmpty() ? 0 : 1.6f + p[k].replaceAll("[^\\p{L}]", "").length() + (p[k].endsWith(",") ? 2.2f : 0); total += peso[k]; }
        int i = f.i;
        for (int k = 0; k < p.length; k++) { if (peso[k] > 0) marcas.add(new long[]{desde + (long) (muestras * va / total), i}); va += peso[k]; i += p[k].length() + 1; }
    }

    /** Quita de la fila lo que ya no se va a decir, para que lo nuevo empiece pronto. */
    private void olvidar(List<Frase> frases) {
        java.util.Set<String> van = new java.util.HashSet<>();
        for (Frase f : frases) van.add(voz + "|" + f.t);
        synchronized (hechas) {
            for (java.util.Iterator<Map.Entry<String, Future<float[]>>> i = hechas.entrySet().iterator(); i.hasNext(); ) {
                Map.Entry<String, Future<float[]>> e = i.next();
                if (!e.getValue().isDone() && !van.contains(e.getKey())) { e.getValue().cancel(false); i.remove(); }
            }
        }
    }

    private Future<float[]> pedir(String t) {
        final int v = voz;
        String k = v + "|" + t;
        synchronized (hechas) {
            Future<float[]> r = hechas.get(k);
            if (r == null) { r = genera.submit(() -> generar(t, v)); hechas.put(k, r); }
            return r;
        }
    }

    private float[] generar(String t, int v) {
        GenerationConfig g = new GenerationConfig();
        g.setSid(v);
        g.setSpeed(.97f);
        g.setExtra(Collections.singletonMap("lang", "es"));
        GeneratedAudio r = motor.generateWithConfig(t.trim(), g);
        float[] a = r.getSamples();
        int i = 0, z = a.length; // quitar el silencio de las puntas; las pausas las ponemos nosotros
        while (i < z && Math.abs(a[i]) < .012f) i++;
        while (z > i && Math.abs(a[z - 1]) < .012f) z--;
        return java.util.Arrays.copyOfRange(a, Math.max(0, i - hz / 100), Math.min(a.length, z + hz / 50));
    }

    /** Corta en la puntuacion; las frases muy cortas se juntan y las muy largas se parten en una coma. */
    private static List<Frase> partir(String t) {
        List<Frase> o = new ArrayList<>();
        int ini = 0;
        for (int i = 0; i < t.length(); i++) {
            char c = t.charAt(i);
            int n = i - ini;
            boolean fin = i == t.length() - 1, espacio = !fin && t.charAt(i + 1) == ' ';
            boolean corta = fin || (espacio && ((".;:?!".indexOf(c) >= 0 && n > 14) || (c == ',' && n > 70) || n > 190));
            if (!corta) continue;
            String s = t.substring(ini, i + 1);
            if (!s.trim().isEmpty()) { int q = 0; while (s.charAt(q) == ' ') q++; o.add(new Frase(s.substring(q), ini + q, c == ',' ? .12f : ".?!".indexOf(c) >= 0 ? .42f : .28f)); }
            ini = i + 1;
        }
        return o;
    }

    void cerrar() { turno++; genera.shutdownNow(); toca.shutdownNow(); }
}
