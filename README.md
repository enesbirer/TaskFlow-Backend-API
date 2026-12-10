# TASKFLOW – Görev ve Proje Yönetim Sistemi REST API

TaskFlow, bir yazılım ekibindeki çalışanların görevlerini oluşturabilmesi, listeleyebilmesi, detaylarını görüntüleyebilmesi, güncelleyebilmesi ve silebilmesi için Node.js ve Express.js ile geliştirilmiş sade bir REST API uygulamasıdır. Görev verileri JSON dosyasında kalıcı olarak saklanır.

## Kullanılan Teknolojiler

- Node.js
- Express.js
- JavaScript
- Node.js File System (`fs/promises`)
- REST API & JSON

## Gereksinimler

- Node.js (v18 veya üzeri önerilir)
- npm

## Proje Klasör Yapısı

```text
TaskFlow/
├── src/
│   ├── controllers/
│   │   └── taskController.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── middleware/
│   │   └── logger.js
│   ├── services/
│   │   └── taskService.js
│   ├── data/
│   │   └── tasks.json
│   └── app.js
├── docs/
│   └── Proje_Tanitimi.docx
├── postman/
│   └── TaskFlow.postman_collection.json
├── screenshots/
│   └── postman/
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## Kurulum ve Çalıştırma

1. Proje dizinine geçin ve bağımlılıkları yükleyin:

```bash
npm install
```

2. Sunucuyu başlatın:

```bash
npm start
```

Sunucu varsayılan olarak `http://localhost:3000` adresinde çalışır.

## API Endpointleri

Tüm görev endpointleri `/api/tasks` altında yer alır:

| Metot | Endpoint | Açıklama | Başarılı Yanıt |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/tasks` | Yeni görev oluşturur | `201 Created` |
| `GET` | `/api/tasks` | Tüm görevleri listeler | `200 OK` |
| `GET` | `/api/tasks/:id` | ID'ye göre görev detayını getirir | `200 OK` |
| `PUT` | `/api/tasks/:id` | Mevcut görevi günceller | `200 OK` |
| `DELETE` | `/api/tasks/:id` | Belirtilen görevi siler | `200 OK` |

### Örnek `POST /api/tasks` İsteği

```json
{
  "title": "Backend API geliştirme",
  "description": "TaskFlow görev yönetimi API'sinin hazırlanması",
  "status": "pending",
  "priority": "high",
  "assignee": "Enes Birer"
}
```

### Örnek `PUT /api/tasks/:id` İsteği

```json
{
  "title": "TaskFlow API tamamlandı",
  "description": "CRUD işlemleri düzenlendi",
  "status": "completed",
  "priority": "medium",
  "assignee": "Enes Birer"
}
```

### Durum ve Öncelik Seçenekleri

- **status:** `pending`, `in_progress`, `completed`
- **priority:** `low`, `medium`, `high`

## Postman Collection İçe Aktarma

1. Postman uygulamasını açın ve sol üstteki **Import** butonuna tıklayın.
2. `postman/TaskFlow.postman_collection.json` dosyasını seçip içe aktarın.
3. Sunucunun `npm start` ile çalıştığından emin olun.
4. İstekleri sırayla çalıştırın (`1. Görev Oluşturma` isteği oluşan görev ID'sini otomatik olarak `taskId` değişkenine kaydeder).
