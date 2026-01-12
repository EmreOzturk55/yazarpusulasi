// backend/server.js
// KIVILCIM v2 - DÜZELTİLMİŞ NİHAİ SERVER
// GÜNCELLEME: Temperature (Sıcaklık) ayarı dinamik hale getirildi.

const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const PORT = process.env.PORT || 5001; 

app.use(cors({
    origin: '*', 
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

if (!process.env.GEMINI_API_KEY) {
    console.error("HATA: .env dosyasında GEMINI_API_KEY bulunamadı!");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
// Kararlı model
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

app.post('/api/chat', async (req, res) => {
    // Frontend'den gelen verileri alıyoruz. 'temperature' burada geliyor.
    const { prompt, systemInstruction, temperature, type, mode } = req.body;

    if (!prompt) return res.status(400).json({ error: "Mesaj boş olamaz." });

    console.log("İstek alındı. Mod:", mode || "standart", "| Sıcaklık:", temperature !== undefined ? temperature : "Varsayılan (0.7)");

    let limitTalimati = "";

    // SADECE 'evaluation' (DEĞERLENDİRME) MODUNDAYSA KELİME SAYISINI KONTROL ET
    if (mode === 'evaluation') {
        const kelimeSayisi = prompt.trim().split(/\s+/).filter(w => w.length > 0).length;
        const hedefLimit = (type === 'siir' || type === 'dortluk') ? 24 : 60;

        if (kelimeSayisi >= hedefLimit) {
            limitTalimati = `
            DURUM ANALİZİ: Öğrenci şu an ${kelimeSayisi} kelime yazdı ve hedef olan ${hedefLimit} kelime sınırını başarıyla geçti.
            
            GÖREVİN: 
            1. Yazdığı metni/şiiri nazikçe değerlendir ve öv.
            2. Cevabının EN SONUNA şu cümleyi MUTLAKA ekle: "Tebrikler, belirlediğimiz kelime sınırına ulaştın! Eğer istersen bir sonraki aşamaya geçebilirsin."
            `;
        } else {
            limitTalimati = `
            DURUM ANALİZİ: Öğrenci şu an ${kelimeSayisi} kelime yazdı. Hedefimiz ${hedefLimit} kelime. Henüz hedefe ulaşamadı.
            
            GÖREVİN:
            1. Geri bildirim verirken, yazıyı biraz daha uzatması veya detaylandırması için onu motive et.
            2. "Henüz kelime hedefine ulaşmadın, hadi biraz daha detay ekleyelim" minvalinde nazik bir uyarı yap.
            `;
        }
    }

    const finalPrompt = `
    ROLÜN: ${systemInstruction || "Sen yardımsever bir öğretmensin."}
    
    ${limitTalimati}

    KULLANICI MESAJI:
    "${prompt}"
    `;

    // --- KRİTİK AYAR BURASI ---
    const generationConfig = {
        // Eğer frontend bir sayı gönderdiyse onu kullan (0 bile olsa),
        // Göndermediyse (undefined ise) varsayılan olarak 0.7 kullan.
        temperature: (temperature !== undefined && temperature !== null) ? Number(temperature) : 0.7,
    };

    let attempts = 0;
    const maxAttempts = 3;

    while (attempts < maxAttempts) {
        try {
            const result = await model.generateContent({
                contents: [{ role: "user", parts: [{ text: finalPrompt }] }],
                generationConfig: generationConfig, // Ayarı modele gönderiyoruz
            });

            const response = await result.response;
            const text = response.text();
            
            res.json({ reply: text });
            return; 

        } catch (error) {
            attempts++;
            console.error(`Deneme ${attempts} başarısız:`, error.message);

            if (error.message.includes('503') || error.message.includes('overloaded') || error.message.includes('429')) {
                if (attempts < maxAttempts) {
                    await wait(2000);
                    continue;
                }
            }
            return res.status(500).json({ error: "Yapay zeka hatası", details: error.message });
        }
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sunucu çalışıyor: Port ${PORT}`);
});