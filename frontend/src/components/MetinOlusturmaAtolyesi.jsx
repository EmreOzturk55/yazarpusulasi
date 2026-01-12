import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { TASLAK_BILGI_METINLERI } from '../data';

// Backend URL Ayarı
const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5001';

const getImageUrl = (path) => {
    if (typeof path === 'object' || (typeof path === 'string' && path.startsWith('data:'))) return path;
    try { return new URL(`../assets/${path}`, import.meta.url).href; } catch (e) { return null; }
};

const MetinOlusturmaAtolyesi = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { tur, tema, secilenKarakter, secilenInspiration, resim, turKey } = location.state || {};
  
  const [taslakMetin, setTaslakMetin] = useState("");
  const [genaiYanit, setGenaiYanit] = useState("Merhaba! 'Kontrol Et' butonuna basarak benden yardım alabilirsin.");
  const [isLoading, setIsLoading] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [modalContent, setModalContent] = useState(null);
  const [buyukResimGoster, setBuyukResimGoster] = useState(false);

  // --- KELİME SAYACI HESAPLAMA ---
  const kelimeSayisi = taslakMetin.trim().split(/\s+/).filter(w => w.length > 0).length;
  // Hedeflenen kelime sayısı: Şiir veya Dörtlük ise 24, diğerleri 60
  const hedefKelime = (tur === 'siir' || turKey === 'dortluk') ? 24 : 60;
  const hedefUlasildi = kelimeSayisi >= hedefKelime;

  const handleKontrolEt = async () => {
    if (!taslakMetin.trim()) { setGenaiYanit("Önce bir şeyler yazmalısın."); return; }
    setIsLoading(true); setGenaiYanit("İnceliyorum...");
    
    let sistemTalimati = `
      Sen 5. sınıf öğrencisine rehberlik eden "Kıvılcım" adında bir yazarlık koçusun.
      GÖREVİN: Aşağıda öğrencinin yazdığı TASLAK METNİ okumak ve içeriği zenginleştirmek için KISA bir yönlendirme yapmak.
      🛑 KESİN KURALLAR:
      1. ASLA "Merhaba" deme. Direkt konuya gir.
      2. ASLA "Metnini bekliyorum" deme.
      3. Cevabın EN FAZLA 2 CÜMLE olsun.
    `;

    if (tur === 'siir') {
      sistemTalimati += `Öğrenci ŞİİR yazıyor. Duyguyu pekiştirecek öneriler ver.`;
    } else {
      if (turKey === 'betimleme') sistemTalimati += `Öğrenci BETİMLEME yapıyor. 5 duyuyu kullanmasını iste.`;
      else if (turKey === 'oykuleyici') sistemTalimati += `Öğrenci ÖYKÜ yazıyor. Merak uyandırıcı bir soru sor.`;
      else if (turKey === 'sirali') sistemTalimati += `Öğrenci SIRALI ANLATIM yapıyor. Olay sırasını kontrol et.`;
      else if (turKey === 'tanitma') sistemTalimati += `Öğrenci TANITMA yapıyor. İlginç bir detay eklemesini öner.`;
    }

    try {
      // --- ÖNEMLİ: 'mode: evaluation' GÖNDERİYORUZ ---
      // Bu sayede server sadece buraya tıklandığında kelime kontrolü yapacak.
      // Diğer sayfalardaki kelime/şiir üretimi etkilenmeyecek.
      const response = await axios.post(`${API_URL}/api/chat`, { 
        prompt: taslakMetin, 
        systemInstruction: sistemTalimati,
        type: turKey === 'dortluk' ? 'dortluk' : tur,
        mode: 'evaluation' 
      });
      setGenaiYanit(response.data.reply);
    } catch (error) { setGenaiYanit("Hata oluştu."); } finally { setIsLoading(false); }
  };

  const handleSonrakiAdim = () => {
    let gonderilecekMetin = taslakMetin;
    if ((turKey === 'oykuleyici' || turKey === 'dortluk') && secilenInspiration) {
      const temizIlham = secilenInspiration.replace(/^"|"$/g, '');
      gonderilecekMetin = `${temizIlham}\n\n${taslakMetin}`;
    }

    navigate('/gozden-gecirme', { 
      state: { 
        taslakMetin: gonderilecekMetin,
        tur, 
        secilenKarakter, 
        turKey, 
        resim,
        secilenInspiration
      } 
    });
  };

  const renderInspirationContent = () => {
    if (turKey === 'betimleme' && secilenKarakter) {
      return (
        <div style={{textAlign: 'center'}}>
          <img src={secilenKarakter.img} alt={secilenKarakter.name} className="InspirationImage" />
          <p style={{fontSize: '1.1rem', color: '#333', marginTop:'10px', textAlign:'left'}}>
            <strong>{secilenKarakter.name}</strong> karakterini betimlemeyi seçtin.
            Onun nasıl göründüğünü, nasıl biri olduğunu ayrıntılarıyla anlatmalısın.
          </p>
        </div>
      );
    }
    if (turKey === 'oykuleyici' && secilenInspiration) {
      return (
        <div className="SelectedSentence">
          <p style={{fontWeight:'bold', color:'#0056b3', marginBottom:'10px'}}>Hikayenin giriş cümlesi:</p>
          <p style={{fontSize:'1.2rem', fontStyle:'italic'}}>"{secilenInspiration}"</p>
        </div>
      );
    }
    if (turKey === 'sirali') {
      return (
        <div style={{textAlign:'left', fontSize:'1.1rem', lineHeight:'1.6', color:'#333'}}>
          <p>Siz de bu bölümde <strong>“Sıralı-kronolojik”</strong> bir metin yazın.</p>
          <br/>
          <p>İster bir gününüzün nasıl geçtiğini, ister yaptığınız bir geziyi, ister bir yemeğin yapılışını anlatabilirsin.</p>
          <br/>
          <p style={{color:'#0056b3'}}><strong>Olayları oluş sırasına göre anlatmayı unutma.</strong></p>
        </div>
      );
    }
    if (turKey === 'tanitma') {
      return (
        <div style={{textAlign:'left', fontSize:'1.1rem', lineHeight:'1.6', color:'#333'}}>
          <p>Bu bölümde istediğiniz bir <strong>nesneyi, yeri ya da kavramı</strong> tanıtan bir paragraf yazınız.</p>
          <br/>
          <p>Paragrafta, o şeyin <strong>ne olduğunu, ne işe yaradığını ve önemli özelliklerini</strong> açıklayın.</p>
        </div>
      );
    }
    // Dörtlük Gösterimi
    if (turKey === 'dortluk' && secilenInspiration) {
      return (
        <div style={{textAlign:'left', padding:'10px'}}>
          <p style={{fontWeight:'bold', color:'#0056b3', marginBottom:'10px'}}>Kıvılcım'ın Dörtlüğü:</p>
          <p style={{whiteSpace: 'pre-line', fontStyle: 'italic', fontSize: '1rem', lineHeight: '1.8', color: '#444'}}>
            {secilenInspiration.replace(/"/g, '')}
          </p>
        </div>
      );
    }
    // Kelime Listesi Gösterimi
    if (turKey === 'kelime' && secilenInspiration) {
      // Kelimeleri virgülden ayırıp temizliyoruz. Eğer cümle geldiyse bile patlamasın diye önlem.
      const hamKelimeler = typeof secilenInspiration === 'string' ? secilenInspiration.split(',') : [];
      const kelimeler = hamKelimeler.map(k => k.trim()).filter(k => k.length < 25); // Çok uzun cümleleri filtrele

      return (
        <div className="SelectedSentence" style={{textAlign:'center'}}>
          <p style={{fontWeight:'bold', color:'#0056b3', marginBottom:'15px'}}>İlham Kelimelerin:</p>
          <div style={{display:'flex', flexWrap:'wrap', gap:'10px', justifyContent:'center'}}>
            {kelimeler.length > 0 ? kelimeler.map((kelime, i) => (
              <span key={i} style={{
                background:'white', padding:'8px 15px', borderRadius:'20px', border:'2px solid #48dbfb', fontWeight:'bold', color:'#333'
              }}>
                {kelime}
              </span>
            )) : <p>Kelimeler yükleniyor...</p>}
          </div>
          <p style={{marginTop:'20px', fontSize:'1rem', color:'#666', fontStyle:'italic'}}>
            Bu kelimelerden istediklerini şiirinde kullanabilirsin.
          </p>
        </div>
      );
    }
    if (turKey === 'gorsel' && resim) {
      return (
        <div style={{textAlign:'center'}}>
           <p style={{fontWeight:'bold', color:'#0056b3', marginBottom:'10px'}}>Bu resimden ilham al:</p>
           <img 
             src={resim} 
             alt="İlham" 
             className="InspirationImage" 
             style={{cursor:'zoom-in', transition:'transform 0.2s'}}
             onClick={() => setBuyukResimGoster(true)}
             title="Büyütmek için tıkla"
           />
           <p style={{fontSize:'0.9rem', color:'#999'}}>(Büyütmek için resme tıkla)</p>
        </div>
      );
    }
    return <p style={{color:'#aaa'}}>İlham kaynağın burada görünecek.</p>;
  };

  const getPlaceholder = () => {
    if (turKey === 'oykuleyici') return "Hikayeyi devam ettir...";
    if (turKey === 'dortluk') return "Dörtlüğü devam ettir...";
    if (tur === 'siir') return "Şiirini buraya yaz...";
    return "Metnini buraya yaz...";
  };

  return (
    <div className="ScreenContainer">
      <div className="ModuleHeader">
        <button className="BackButton" onClick={() => navigate('/planlama')}>⬅ Geri</button>
        <h1 className="PageTitle">2. Durak: Yazar Masası</h1>
      </div>

      <div className="ModuleContent WritingModule">
        
        {/* SOL SÜTUN */}
        <div className="InspirationColumn" style={{justifyContent:'flex-start'}}>
          {renderInspirationContent()}
        </div>

        {/* ORTA: YAZI ALANI */}
        <div className="WritingArea">
          <textarea 
            className="WritingTextarea" 
            value={taslakMetin}
            onChange={(e) => setTaslakMetin(e.target.value)}
            spellCheck="false"
            placeholder={getPlaceholder()}
            style={{ height: 'calc(100% - 50px)', resize: 'none' }} 
          />
          
          {/* Kelime Sayacı */}
          <div style={{display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginBottom: '10px', marginTop: '5px', paddingRight: '5px'}}>
            <span style={{fontSize: '0.9rem', fontWeight: 'bold', color: hedefUlasildi ? '#27ae60' : '#7f8c8d', transition: 'color 0.3s ease'}}>
              Kelime Sayısı: {kelimeSayisi} / {hedefKelime}
              {hedefUlasildi && <span style={{marginLeft: '5px'}}>✅</span>}
            </span>
          </div>

          {/* KİLİTLENEBİLİR BUTON */}
          <button 
            className="NextStepButton" 
            onClick={handleSonrakiAdim} 
            disabled={isLoading || !hedefUlasildi}
            style={{ 
                opacity: (isLoading || !hedefUlasildi) ? 0.5 : 1, 
                cursor: (isLoading || !hedefUlasildi) ? 'not-allowed' : 'pointer' 
            }}
            title={hedefUlasildi ? "Sonraki aşamaya geçebilirsin" : `Devam etmek için ${Math.max(0, hedefKelime - kelimeSayisi)} kelime daha yazmalısın.`}
          >
            Bitirdim, İlerle ➡
          </button>
        </div>
        
        {/* SAĞ: KIVILCIM REHBERİ */}
        <div className="FeedbackArea">
          <h3>🧭 Yazar Pusulası Rehberi</h3>
          <button className="ActionButton" onClick={handleKontrolEt} disabled={isLoading}>🧠 Kontrol Et</button>
          <div className="FeedbackBox">{isLoading ? "Düşünüyorum..." : genaiYanit}</div>
        </div>
      </div>

      {/* Büyük Resim Modalı */}
      {buyukResimGoster && resim && (
        <div className="ModalOverlay" onClick={() => setBuyukResimGoster(false)} style={{zIndex:3000}}>
          <div style={{position:'relative', maxWidth:'90%', maxHeight:'90%'}}>
            <button 
              onClick={() => setBuyukResimGoster(false)}
              style={{position:'absolute', top:'-40px', right:'-40px', background:'white', border:'none', borderRadius:'50%', width:'40px', height:'40px', fontSize:'1.5rem', cursor:'pointer', fontWeight:'bold'}}
            >X</button>
            <img src={resim} alt="Büyük İlham" style={{maxWidth:'100%', maxHeight:'85vh', borderRadius:'10px', boxShadow:'0 0 50px rgba(0,0,0,0.5)', border:'5px solid white'}} />
          </div>
        </div>
      )}
    </div>
  );
};

export default MetinOlusturmaAtolyesi;