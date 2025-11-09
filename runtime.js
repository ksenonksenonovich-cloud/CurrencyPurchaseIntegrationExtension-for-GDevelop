{
  "name": "InAppPurchases",
  "fullName": "In-App Purchases",
  "description": "Расширение для интеграции покупки валют в игру",
  "author": "AI Chat",
  "version": "1.0.0",
  "tags": ["purchase", "currency", "in-app"],
  "dependencies": {},
  "platforms": ["web"],
  "eventsFunctions": [
    {
      "name": "StartPurchase",
      "description": "Начинает покупку игровой валюты",
      "async": true,
      "parameters": [
        {
          "type": "string",
          "name": "productID",
          "label": "ID продукта для покупки"
        }
      ]
    },
    {
      "name": "RestorePurchases",
      "description": "Восстанавливает предыдущие покупки",
      "async": true,
      "parameters": []
    },
    {
      "name": "GetPurchaseStatus",
      "description": "Проверяет статус покупки",
      "async": false,
      "parameters": []
    }
  ],
  "objectTypes": []
}