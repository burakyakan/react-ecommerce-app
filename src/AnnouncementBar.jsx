import React, {useEffect, useState} from "react";
import style from './AnnouncementBar.module.css'

function AnnouncementBar() {  

  const announcements = [
    "Beklenen An Geldi: Leonida'nın Sakladıklarını PlayStation®5 Pro Gücüyle Keşfet!",
    "Vice City Seni Bekliyor: GTA VI Şimdi Stoklarda!",
    "5000 TL ve Üstü Alışverişe Kargo Bedava!",
    "Nefes Kesici Yenilik: Yeni iPhone 18 Pro Serisini Keşfedin!",
    "Seçili Kredi Kartlarına 12 Aya Kadar Vade Farksız Taksit İmkânı",
    "Saat 14.00'a Kadar Verilen Siparişlerde Aynı Gün Kargo!",
    "Yeni Üyelere Özel HOSGELDIN10 Kodu ile Tüm Ürünlerde %10 İndirim! *",
    "İstanbul, Ankara ve İzmir İçi Aynı Gün Teslimat İmkanı",
    "Yeni MacBook Neo. Harika bir Mac, harikulade bir fiyatla.",
    "🎓 Eğitime Özel Fırsatlar Başladı! MacBook ve iPad’lerde Öğrenci İndirimini Kaçırma!",
    "BirazıBurada 3. Ayını Kutluyor! 3. Aydönümüne Özel Tüm Ürünlerde Geçerli Ekstra %3 İndirim!"
    

    
  ];

  const [currentIndex, setCurrentIndex] = useState(0);


useEffect(() => {
  
  if (announcements.length <= 1) return;

  const interval = setInterval(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) %  announcements.length);
  }, 7000);

  return (() => clearInterval(interval));

}, [announcements.length]);


  return (
    <div className={style.announcementBar}>
      <p className={style.announcementText}>{announcements[currentIndex]}</p>
    </div>
  );

}

export default AnnouncementBar