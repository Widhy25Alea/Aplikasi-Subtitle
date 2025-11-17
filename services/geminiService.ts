import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    // This is a fallback for development and will be handled by the environment in production.
    console.warn("API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

// Helper function to convert a File object to a GoogleGenAI.Part object.
async function fileToGenerativePart(file: File) {
    const base64EncodedDataPromise = new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            if (typeof reader.result === 'string') {
                resolve(reader.result.split(',')[1]);
            } else {
                reject(new Error("Failed to read file as data URL."));
            }
        };
        reader.onerror = (err) => reject(err);
        reader.readAsDataURL(file);
    });
    const data = await base64EncodedDataPromise;
    return {
        inlineData: {
            data,
            mimeType: file.type
        }
    };
}

export async function generateSubtitles(videoFile: File): Promise<string> {
    try {
        const prompt = `Anda adalah seorang ahli sinkronisasi subtitle profesional. Prioritas UTAMA Anda adalah SINKRONISASI WAKTU PRESISI TINGGI.

Tugas Anda adalah membuat subtitle dari audio video, dengan output format JSON.

ATURAN WAJIB:
1.  **TIMING PRESISI TINGGI:**
    -   \`start\`: HARUS menandai momen TEPAT saat suara kata pertama terdengar. JANGAN mulai saat hening.
    -   \`end\`: HARUS menandai momen TEPAT saat suara kata terakhir selesai diucapkan.
2.  **PANJANG SUBTITLE:**
    -   Setiap baris subtitle HARUS berisi 2 SAMPAI 3 KATA SAJA.
    -   JANGAN PERNAH membuat baris subtitle yang lebih dari 3 kata.
3.  **BAHASA & FORMAT:**
    -   Transkripsikan audio ke dalam Bahasa Indonesia.
    -   Output HARUS berupa array JSON yang valid tanpa teks atau penjelasan lain di luarnya.

Contoh output yang BENAR (perhatikan timing dan panjang teks):
[
  {"start": 0.52, "end": 1.81, "text": "Halo semuanya,"},
  {"start": 2.25, "end": 3.48, "text": "selamat datang"},
  {"start": 3.61, "end": 5.09, "text": "di video kami."},
  {"start": 5.23, "end": 6.77, "text": "Hari ini kita"},
  {"start": 6.91, "end": 8.03, "text": "akan belajar"}
]

Sekarang, proses video ini dan hasilkan subtitle sesuai SEMUA ATURAN di atas dengan SANGAT TELITI.`;

        const videoPart = await fileToGenerativePart(videoFile);

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: { parts: [videoPart, { text: prompt }] },
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            start: { type: Type.NUMBER, description: "Waktu mulai subtitle dalam detik." },
                            end: { type: Type.NUMBER, description: "Waktu selesai subtitle dalam detik." },
                            text: { type: Type.STRING, description: "Teks subtitle (2-3 kata)." },
                        },
                        required: ["start", "end", "text"],
                    },
                },
            },
        });

        const jsonText = response.text;
        if (!jsonText) {
          throw new Error("No JSON text returned from API.");
        }
        return jsonText;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Gagal membuat subtitle dari layanan AI.");
    }
}