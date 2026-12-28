[Türkçe](#tr) · [English](#english)

<a id="tr"></a>

# NetWatch | Olay günlüğü demosu

[Canlı demo](https://fatihbykll.github.io/demos/netwatch/)

Altı kurgusal sistem olayını önceliğe göre filtreleyen, çevrimdışı çalışan bir arayüz. Bu bağımsız örnekte ağ dinleme, gerçek günlükler, kimlik bilgisi toplama veya sunucu bağlantısı bulunmaz.

## Çalıştırma

Depoyu indirin ve `index.html` dosyasını tarayıcıda açın. Paket kurulumu gerekmez.

## Kontrol

1. İlk açılışta altı olay görünür.
2. **Yüksek** seçildiğinde disk kapasitesi ve izleme hizmetiyle ilgili iki satır kalır.
3. **Tümü** seçildiğinde altı satır geri gelir.

Örnek veri ve filtreleme [events.js](events.js) içinde bulunur. Tablo içeriği metin olarak eklenir. Sayfa harici kaynak kullanmaz.

---

<a id="english"></a>

## NetWatch · Event log

[Live demo](https://fatihbykll.github.io/demos/netwatch/)

This offline dashboard filters six fictional system events by priority. All data stays in the browser. The demo does not monitor traffic, collect credentials or contact a server.

### Try it

Open `index.html` in a browser. No installation is required. Select **Yüksek** (High) to show the disk capacity and monitoring service events. Select **Tümü** (All) to restore the six rows.

[events.js](events.js) contains the sample data and filter logic. Table cells use text content. The page loads its styling from [style.css](style.css).

[↑ Türkçe](#tr)
