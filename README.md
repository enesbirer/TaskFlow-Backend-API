# TaskFlow – Görev ve Proje Yönetim Sistemi API

TaskFlow, bir yazılım ekibindeki görevlerin oluşturulması, listelenmesi, görüntülenmesi, güncellenmesi ve silinmesi için geliştirilmiş bir REST API projesidir. Node.js ve Express.js kullanır; görev kayıtlarını veritabanı yerine JSON dosyasında saklar.

## Özellikler

- Görev oluşturma, listeleme, detay görüntüleme, güncelleme ve silme (CRUD)
- Görev durumu ve önceliği tanımlama, görevleri sorumlu kişiye atama
- JSON dosyası üzerinden kalıcı veri saklama
- Her isteğin HTTP metodu, endpoint ve zaman bilgisini yazan Logger middleware
- Temel hata ve HTTP durum kodu yönetimi

## Teknolojiler

- Node.js, Express.js ve JavaScript (CommonJS)
- Node.js File System (fs/promises)
- JSON ve Postman

## Gereksinimler

- Node.js 18 veya üzeri
- npm

## Kurulum

Depoyu bilgisayarınıza indirin veya klonlayın:

    git clone https://github.com/enesbirer/TaskFlow-Backend-API.git
    cd TaskFlow-Backend-API
    npm install
    npm start

Sunucu varsayılan olarak http://localhost:3000 adresinde çalışır. Port, PORT ortam değişkeni üzerinden değiştirilebilir.

## API Uç Noktaları

Temel adres: http://localhost:3000/api/tasks

| Method | Endpoint | Açıklama | Başarılı yanıt |
|---|---|---|---|
| POST | /api/tasks | Yeni görev oluşturur. | 201 Created |
| GET | /api/tasks | Tüm görevleri listeler. | 200 OK |
| GET | /api/tasks/:id | ID'ye göre görev detayını getirir. | 200 OK |
| PUT | /api/tasks/:id | Mevcut görevi günceller. | 200 OK |
| DELETE | /api/tasks/:id | Görevi siler. | 200 OK |

Görev bulunamadığında ilgili detay, güncelleme veya silme isteği 404 Not Found döndürür. Geçersiz başlık, durum veya öncelik değerleri için 400 Bad Request kullanılır.

### Örnek görev oluşturma isteği

    POST /api/tasks
    Content-Type: application/json

    {
      "title": "Backend API geliştirme",
      "description": "TaskFlow görev yönetimi API'sinin hazırlanması",
      "status": "pending",
      "priority": "high",
      "assignee": "Enes Birer"
    }

### Görev veri modeli

| Alan | Açıklama |
|---|---|
| id | Sistem tarafından oluşturulan benzersiz kimlik |
| title | Görev başlığı (zorunlu) |
| description | Görev açıklaması |
| status | pending, in_progress veya completed |
| priority | low, medium veya high |
| assignee | Görevden sorumlu kişi |
| createdAt | Oluşturulma zamanı |
| updatedAt | Son güncellenme zamanı |

Başlık zorunludur. Durum belirtilmezse pending, öncelik belirtilmezse medium değeri atanır. Kimlik ve tarih alanları sunucu tarafından oluşturulur.

## Veri Saklama

Görevler src/data/tasks.json dosyasında tutulur. Uygulama yeniden başlatıldığında kayıtlar dosyadan okunur; CRUD işlemlerindeki değişiklikler aynı dosyaya yazılır.

## Logger Middleware

src/middleware/logger.js, API'ye gelen her istekte HTTP metodunu, istek yolunu ve ISO tarih-saat bilgisini konsola yazar.

Örnek log:

    [2026-12-11T12:00:00.000Z] GET /api/tasks

## Postman ile Test

1. Postman'ı açın ve Import seçeneğine tıklayın.
2. postman/TaskFlow.postman_collection.json dosyasını içe aktarın.
3. Sunucunun npm start komutuyla çalıştığından emin olun.
4. Koleksiyondaki istekleri sırayla çalıştırın: görev oluşturma (POST), listeleme (GET), detay (GET), güncelleme (PUT) ve silme (DELETE).

Koleksiyonda baseUrl değişkeni http://localhost:3000 olarak tanımlıdır. POST isteği başarılı olduğunda dönen görev kimliği taskId değişkenine otomatik kaydedilir; sonraki istekler bu değeri kullanır.

## Postman Test Ekran Görüntüleri

Aşağıdaki ekran görüntüleri Postman üzerinden alınmıştır. Dört işlem doğru HTTP metodu ve başarılı yanıt koduyla görüntülenmektedir.

### 1. Görev oluşturma — POST /api/tasks (201 Created)

![Görev oluşturma - 201 Created](screenshots/postman/01-gorev-olusturma.png)

### 2. Görevleri listeleme — GET /api/tasks (200 OK)

![Görevleri listeleme - 200 OK](screenshots/postman/02-gorevleri-listeleme.png)

### 3. Görev detayı — GET /api/tasks/:id (200 OK)

![Görev detayı - 200 OK](screenshots/postman/03-gorev-detayi.png)

### 4. Görev güncelleme — PUT /api/tasks/:id

**Bu testin ekran görüntüsü yeniden alınmalıdır.** İlk yüklenen görüntüde sekme adı "Görev Güncelleme (PUT)" olmasına rağmen HTTP metodu alanında GET seçili. Bu nedenle görüntü başarılı bir PUT testi olarak kabul edilemez. Mevcut dosya bu karışıklığı belirtmek için `04-gorev-guncelleme-GET-secili.png` adıyla tutulmuştur. Postman'da metodu PUT olarak seçip isteği yeniden gönderdikten sonra doğru ekran görüntüsünü `04-gorev-guncelleme.png` adıyla ekleyin.

[Mevcut ekran görüntüsünü görüntüle (GET seçili)](screenshots/postman/04-gorev-guncelleme-GET-secili.png)

### 5. Görev silme — DELETE /api/tasks/:id (200 OK)

![Görev silme - 200 OK](screenshots/postman/05-gorev-silme.png)
## Proje Dokümanları

- [Proje Tanıtım Dokümanı](docs/Proje_Tanitimi.docx)
- [API ve Veri Modeli Tasarımı](docs/API_Tasarimi.md)
- [Postman Koleksiyonu](postman/TaskFlow.postman_collection.json)

## Klasör Yapısı

    TaskFlow-Backend-API/
    ├── src/
    │   ├── controllers/taskController.js
    │   ├── data/tasks.json
    │   ├── middleware/logger.js
    │   ├── routes/taskRoutes.js
    │   ├── services/taskService.js
    │   └── app.js
    ├── docs/
    │   ├── API_Tasarimi.md
    │   └── Proje_Tanitimi.docx
    ├── postman/TaskFlow.postman_collection.json
    ├── screenshots/postman/
    ├── server.js
    ├── package.json
    ├── package-lock.json
    ├── .gitignore
    └── README.md
