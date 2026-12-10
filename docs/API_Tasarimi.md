# TaskFlow – API ve Veri Modeli Tasarımı

## 1. Genel Bakış

TaskFlow, görev yönetimi için REST API olarak tasarlanmıştır. İstemci ile sunucu arasındaki veri alışverişi JSON biçimindedir. Sunucu Node.js ve Express.js üzerinde çalışır. Görev kayıtları src/data/tasks.json dosyasında saklanır.

Temel adres: http://localhost:3000

## 2. Görev Veri Modeli

| Alan | Tür | Zorunluluk | Açıklama |
|---|---|---|---|
| id | String (UUID) | Sistem üretir | Her göreve ait benzersiz kimlik |
| title | String | Zorunlu | Görev başlığı |
| description | String | İsteğe bağlı | Görev açıklaması |
| status | String | İsteğe bağlı | pending, in_progress, completed |
| priority | String | İsteğe bağlı | low, medium, high |
| assignee | String | İsteğe bağlı | Görevden sorumlu kişi |
| createdAt | ISO 8601 String | Sistem üretir | Oluşturulma zamanı |
| updatedAt | ISO 8601 String | Sistem üretir | Son güncelleme zamanı |

Varsayılan değerler: status = pending, priority = medium. id, createdAt ve updatedAt alanları sunucu tarafından oluşturulur.

## 3. Endpoint Tasarımı

| HTTP metodu | Endpoint | İşlem | Başarı kodu |
|---|---|---|---|
| POST | /api/tasks | Yeni görev oluşturma | 201 |
| GET | /api/tasks | Tüm görevleri listeleme | 200 |
| GET | /api/tasks/:id | Tek görevin detayını getirme | 200 |
| PUT | /api/tasks/:id | Görev bilgilerini güncelleme | 200 |
| DELETE | /api/tasks/:id | Görevi silme | 200 |

### POST /api/tasks

İstek gövdesinde title alanı zorunludur. description, status, priority ve assignee alanları gönderilebilir.

    {
      "title": "Backend API geliştirme",
      "description": "Görev yönetimi servisinin hazırlanması",
      "status": "pending",
      "priority": "high",
      "assignee": "Enes Birer"
    }

Başarılı istekte 201 Created ve oluşturulan görev nesnesi döndürülür.

### GET /api/tasks

Kayıtlı görevlerin tamamını JSON dizisi olarak döndürür. Boş veri dosyasında boş dizi ([]) döner.

### GET /api/tasks/:id

Belirtilen kimliğe sahip görevi döndürür. Kayıt yoksa 404 Not Found yanıtı verir.

### PUT /api/tasks/:id

Gönderilen alanlarla mevcut görevi günceller. Gönderilmeyen alanlar korunur. Görev bulunamazsa 404 Not Found döndürür.

### DELETE /api/tasks/:id

Belirtilen görevi veri dosyasından kaldırır. Başarılı işlemde silinen görevin bilgisi ve mesaj döndürülür. Görev yoksa 404 Not Found döner.

## 4. Middleware ve Hata Yönetimi

- Logger: Her isteğin HTTP metodu, endpoint'i ve zaman damgası konsola yazılır.
- JSON ayrıştırma: express.json() ile JSON istek gövdeleri okunur.
- Hata yanıtları: Geçersiz JSON veya temel alan değerleri için 400, bulunamayan endpoint/kayıt için 404, beklenmeyen sunucu hataları için 500 durum kodları kullanılır.

## 5. Katmanlar

- Routes: HTTP endpointlerini ilgili controller fonksiyonlarına yönlendirir.
- Controllers: İstek verilerini alır, temel kontrolleri yapar ve HTTP yanıtını oluşturur.
- Services: Görevlerin JSON dosyasından okunması ve dosyaya yazılması işlemlerini yürütür.
- Data: Görev kayıtlarını içeren tasks.json dosyasını barındırır.
- Middleware: İstek kayıtlarını tutan Logger fonksiyonunu içerir.
