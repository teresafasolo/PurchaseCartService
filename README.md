# Purchase Cart Service

Servizio minimale in Node.js + TypeScript che espone alcune API per un carrello e un endpoint per calcolare il prezzo (con IVA) di un ordine.

Prerequisiti
- Node.js >=16+ 
- npm
- Docker

Installazione (sorgente)

1. Dal root del progetto installa le dipendenze:

```bash
npm ci
```

2. Build e start (produzione locale):

```bash
npm run build
npm start
```

3. Eseguire i test

```bash
npm test
```

API principali

- GET / -> informazioni sul servizio
- GET /health -> controllo di integrità (ritorna { status: 'ok' })
- GET /cart -> stato attuale del carrello in memoria
- POST /cart/items -> aggiunge un item al carrello (body JSON: { name, quantity, priceCents })
- DELETE /cart/items/:id -> rimuove un item dal carrello
- POST /orders -> calcola prezzo e IVA per un ordine

Esempio: calcolare il prezzo di un ordine

Request (JSON):

```json
{
	"order": {
		"items": [
			{ "product_id": 1, "quantity": 1 },
			{ "product_id": 2, "quantity": 5 },
			{ "product_id": 3, "quantity": 1 }
		]
	}
}
```

curl di esempio:

```bash
curl -sS -X POST http://localhost:9090/orders \
	-H "Content-Type: application/json" \
	-d '{"order":{"items":[{"product_id":1,"quantity":1},{"product_id":2,"quantity":5},{"product_id":3,"quantity":1}]}}'
```

Risposta:

```json
{
	"orderId": "<uuid>",
	"totalPriceCentsExclVat": 7250,
	"totalVatCents": 325,
	"totalPriceCentsInclVat": 7575,
	"items": [
		{ "product_id": 1, "name": "Widget", "quantity": 1, "priceCentsExclVat": 1000, "vatCents": 200, "priceCentsInclVat": 1200 },
		{ "product_id": 2, "name": "Gadget", "quantity": 5, "priceCentsExclVat": 1250, "vatCents": 125, "priceCentsInclVat": 1375 },
		{ "product_id": 3, "name": "Service Fee", "quantity": 1, "priceCentsExclVat": 5000, "vatCents": 0, "priceCentsInclVat": 5000 }
	]
}
```

Un'interfaccia Swagger UI è disponibile su:

- http://localhost:9090/docs

Spec JSON su:

- http://localhost:9090/docs/openapi.json


1. Build dell'immagine (il Dockerfile copia il progetto in `/mnt` dentro l'immagine):

```bash
docker build -t purchase-cart-service:latest .
```

2. Esegui il container collegando la porta 9090:

```bash
docker run --rm -p 9090:9090 purchase-cart-service:latest
```

3. Eseguire gli script inclusi nella immagine (possono essere lanciati come comandi del container):

```bash
# build dentro il container (usa /mnt/scripts/build.sh)
docker run --rm purchase-cart-service:latest /mnt/scripts/build.sh

# esegui i test dentro il container
docker run --rm purchase-cart-service:latest /mnt/scripts/test.sh

# avvia il servizio (equivalente a ENTRYPOINT)
docker run --rm -p 9090:9090 purchase-cart-service:latest
```
---

