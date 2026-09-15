import aliceImg from './assets/karakterler/alice.png';
import buzKralicesiImg from './assets/karakterler/buz_kralicesi.png';
import gencSihirbazImg from './assets/karakterler/genc_sihirbaz.png';
import heidiImg from './assets/karakterler/heidi.png';
import keloglanImg from './assets/karakterler/keloglan.png';
import kotuBuyucuImg from './assets/karakterler/kotu_buyucu.png';
import nasreddinHocaImg from './assets/karakterler/nasreddin_hoca.png';
import pamukPrensesImg from './assets/karakterler/pamuk_prenses.png';
import pinokyoImg from './assets/karakterler/pinokyo.png';
import savasciKizImg from './assets/karakterler/savasci_kiz.png';

// ÖRNEK METİN GÖRSELLERİ (Bunlar değişmedi)
import peterImg from './assets/ornekler/peter.jpg';
import aliMirmirImg from './assets/ornekler/ali_ve_mirmir.jpg';
import deneyImg from './assets/ornekler/deney.jpg';
import telefonImg from './assets/ornekler/telefon.jpg';

export const KARAKTERLER = [
  { id: 'alice', name: 'Alice', img: aliceImg },
  { id: 'buz_kralicesi', name: 'Buz Kraliçesi', img: buzKralicesiImg },
  { id: 'genc_sihirbaz', name: 'Genç Sihirbaz', img: gencSihirbazImg },
  { id: 'heidi', name: 'Heidi', img: heidiImg },
  { id: 'keloglan', name: 'Keloğlan', img: keloglanImg },
  { id: 'kotu_buyucu', name: 'Kötü Büyücü', img: kotuBuyucuImg },
  { id: 'nasreddin_hoca', name: 'Nasreddin Hoca', img: nasreddinHocaImg },
  { id: 'pamuk_prenses', name: 'Pamuk Prenses', img: pamukPrensesImg },
  { id: 'pinokyo', name: 'Pinokyo', img: pinokyoImg },
  { id: 'savasci_kiz', name: 'Savaşçı Kız', img: savasciKizImg }
];

export const TEMALAR = [
  { id: 'oyun', baslik: "Oyun Dünyası", renk: "#FF9F43" },
  { id: 'ataturk', baslik: "Atatürk'ü Tanımak", renk: "#EF5777" },
  { id: 'duygu', baslik: "Duygularımı Tanıyorum", renk: "#575fcf" },
  { id: 'gelenek', baslik: "Geleneklerimiz", renk: "#0be881" },
  { id: 'iletisim', baslik: "İletişim ve Sosyal İlişkiler", renk: "#ffc048" },
  { id: 'saglik', baslik: "Sağlıklı Yaşıyorum", renk: "#05c46b" }
];

export const DUZ_YAZI_TURLERI = [
  {
    id: 'betimleme',
    baslik: 'Betimleme Paragrafı',
    aciklama: 'Bir karakteri detaylıca anlat.',
    bilgiBaslik: 'Betimleme Paragrafı Nedir?',
    bilgiMetni: 'Betimleme paragrafı, bir kişiyi, yeri, nesneyi ya da bir durumu okuyanın zihninde canlandıracak şekilde ayrıntılı olarak anlatan paragraftır. Bu tür paragraflarda amaç, okura adeta bir resim çizmek gibidir. Yazar, renkleri, şekilleri, sesleri, kokuları ve diğer özellikleri anlatır; böylece okur, anlatılan şeyi kendi gözleriyle görüyormuş gibi hisseder.',
    ornekBaslik: "Betimleme Örneği (Peter Pan)",
    ornekMetin: 'Peter Pan, hiç büyümeyen ve hayal gücünün sınırlarını zorlayan efsanevi bir çocuktur. Dış görünüşüyle tam bir macera tutkunudur. Yeşil yapraklardan dikilmiş kıyafetleri, sivri külah şapkası ve sırtındaki küçük hançeriyle her an yeni bir serüvene atılmaya hazırdır. Var olmayan Ülke’ de yaşayan Peter, peri tozu sayesinde gökyüzünde bir kuş gibi özgürce uçabilir. Kaptan Kanca ve korsanlarına karşı cesurca savaşırken bile yüzünden o haylaz ve muzip gülümsemesi hiç eksik olmaz. Sorumluluklardan kaçan, her zaman çocuk kalmak isteyen bu neşeli karakter, liderlik ettiği Kayıp Çocuklar ile birlikte dostluğun ve bitmeyen çocukluğun sembolüdür.',
    resim: peterImg
  },
  {
    id: 'oykuleyici',
    baslik: 'Öyküleyici Paragraf',
    aciklama: 'Bir olayı hikaye et.',
    bilgiBaslik: 'Öyküleyici Paragraf Nedir?',
    bilgiMetni: 'Öyküleyici paragraflar, yaşanmış veya hayal ürünü olayların anlatıldığı paragraflardır. Bu paragraflarda olayın kimler tarafından, nerede ve ne zaman yaşandığına yer verilir. Bu tür paragraflar tek başlarına kullanılabildikleri gibi birden fazla olayın yer aldığı masal, hikâye ve romanların içinde de karşımıza çıkar.',
    ornekBaslik: "Öyküleyici Paragraf Örneği (Ali ve Mırmır)",
    ornekMetin: 'Sabah güneşinin ince ince süzüldüğü o serin havada, Ali her zamanki gibi okul yoluna koyuldu. Sokakların henüz kalabalıklaşmamış olması ona huzur veriyordu. Köşeyi döndüğünde, mahallenin yaşlı kedisi Mırmır\'ın yolun ortasında oturduğunu gördü. Yanına eğilip kediyi okşarken zamanın nasıl geçtiğini fark etmedi. Bir anda okul zilinin çaldığını duyunca paniğe kapıldı. Çantasını sırtına daha sıkı yerleştirip hızlı adımlarla koşmaya başladı. Nefes nefese okula vardığında, arkadaşlarının onu el sallayarak karşıladığını görünce rahatladı.',
    resim: aliMirmirImg
  },
  {
    id: 'sirali',
    baslik: 'Sıralı-Kronolojik Metin',
    aciklama: 'Olayları oluş sırasına göre anlat.',
    bilgiBaslik: 'Sıralı-Kronolojik Metin Nedir?',
    bilgiMetni: 'Sıralı-kronolojik metin yapısı, bir olayın zaman içindeki gelişimini adım adım anlatan metin türüdür. Olaylar ilk önce olan, sonra gerçekleşen ve en son meydana gelen biçiminde düzenlenir. Amaç, okurun olayların hangi sırayla gerçekleştiğini kolayca anlamasını sağlamaktır. Bu metinlerde genellikle "önce, ardından, daha sonra, bir süre sonra, en sonunda…" gibi zaman belirten ifadeler bulunur. Anlatım, tıpkı bir film şeridi gibi olayların baştan sona akışını gösterir.',
    ornekBaslik: "Sıralı-kronolojik Metin Örneği (Sirke Deneyi)",
    ornekMetin: 'Sirke ile karbonatın tepkimesini incelemek için önce boş bir bardağın içine iki kaşık karbonat koydum. Ardından yavaşça üzerine yarım çay bardağı sirke döktüm. Sirke karbonatla temas eder etmez kabarcıklar hızla yükselmeye başladı ve bardaktan taşacak kadar köpük oluştu. Köpürmenin birkaç saniye içinde arttığını, daha sonra yavaş yavaş azaldığını gözlemledim. Son olarak köpük tamamen söndüğünde, bardağın dibinde beyaz bir tortu kaldığını fark ettim. Böylece deney, karbondioksit gazının oluştuğunu açıkça göstererek tamamlandı.',
    resim: deneyImg
  },
  {
    id: 'tanitma',
    baslik: 'Tanıtma Paragrafı',
    aciklama: 'Bir nesneyi veya kavramı tanıt.',
    bilgiBaslik: 'Tanıtma Paragrafı Nedir?',
    bilgiMetni: 'Tanıtma paragrafı, bir kişiyi, nesneyi, yeri, kurumu, olayı ya da kavramı tanıtmak, yani okuyucuya o şey hakkında bilgi vermek amacıyla yazılan paragraftır. Bu paragraf türünde amaç, tanıtılan varlığın özelliklerini, işlevini, önemini, kullanım alanını veya genel niteliklerini açıklamaktır. Yazar; nesnel, açıklayıcı ve bilgilendirici bir anlatım kullanır. Hikâye etme ya da zaman akışı yoktur.',
    ornekBaslik: "Tanıtma Paragrafı Örnek (Akıllı Telefonlar)",
    ornekMetin: 'Akıllı telefonlar, modern yaşamın vazgeçilmez iletişim araçlarından biri hâline gelmiştir. İnternet bağlantısı, fotoğraf ve video çekme, mesajlaşma, oyun oynama, müzik dinleme, harita kullanma ve çeşitli uygulamalara erişme gibi pek çok işlevi tek bir cihazda toplar. Bu sayede kullanıcılar hem işlerini hızlı ve pratik bir şekilde halledebilir hem de gün içinde bilgiye anında ulaşma fırsatı yakalar. Ayrıca sosyal medya uygulamaları aracılığıyla arkadaşlarıyla iletişim kurabilir, gündemi takip edebilir ve keyifli vakit geçirebilirler. Kısacası akıllı telefonlar, hem günlük hayatı kolaylaştıran hem de insanların eğlence ve sosyal etkileşim ihtiyaçlarını karşılayan çok yönlü teknolojik araçlardır.',
    resim: telefonImg
  }
];

export const BILGI_KARTLARI = DUZ_YAZI_TURLERI.reduce((acc, tur) => {
  acc[tur.id] = tur;
  return acc;
}, {});

export const TASLAK_BILGI_METINLERI = BILGI_KARTLARI;

export const NASIL_CALISIR_METNI = [
  {
    baslik: "Planlama:",
    icerik: "Yazma öncesi hazırlık yapmaktır. Planlamada önce metnin konusunu seçeriz, sonra konuyla ilgili bilgi toplarız veya var olan bilgilerimizi düzenleriz. Metinde bu bilgilere nasıl ve hangi sırayla yer vereceğimizi belirleriz. Yazımızın dil ve anlatım özelliklerine karar veririz."
  },
  {
    baslik: "Taslak (Metin) Oluşturma:",
    icerik: "Yaptığımız plana göre yazımızı oluşturduğumuz stratejidir. Burada kusursuz yazmak değil, metnin ana yapısını oluşturmak önemlidir. Bu aşamada rahat davranabiliriz çünkü taslağımızı gözden geçirme stratejisiyle düzenleyeceğiz."
  },
  {
    baslik: "Gözden Geçirme:",
    icerik: "Taslağımızı hem içerik hem yazım ve noktalama yönünden düzenlediğimiz aşamadır. Bu aşamada taslağımızı birkaç kez okumak önemlidir. Belirlediğimiz hataları düzeltip yazımızda gerekli gördüğümüz yerlerde ekleme ve çıkarmalar yapabiliriz."
  },
  {
    baslik: "Paylaşma:",
    icerik: "Yazdığımız metni nasıl ve kimlerle paylaşacağımıza karar vererek gerekli çalışmaları yaptığımız stratejidir."
  }
];

// --- YENİ EKLENEN KISIM: ŞİİR TEMA GÖRSELLERİ ---
const temaResimleri = import.meta.glob('./assets/temalar/**/*.jpg', { eager: true });

export const getTemaResmi = (temaBaslik, resimNo) => {
  let klasor = "";
  if (temaBaslik.includes("Oyun")) klasor = "oyun";
  else if (temaBaslik.includes("Atatürk")) klasor = "ataturk";
  else if (temaBaslik.includes("Duygu")) klasor = "duygu";
  else if (temaBaslik.includes("Gelenek")) klasor = "gelenek";
  else if (temaBaslik.includes("İletişim")) klasor = "iletisim";
  else if (temaBaslik.includes("Sağlıklı")) klasor = "saglik";

  const yol = `./assets/temalar/${klasor}/${resimNo}.jpg`;
  return temaResimleri[yol]?.default || null;
};