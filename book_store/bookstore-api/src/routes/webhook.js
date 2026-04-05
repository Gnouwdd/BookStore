const express = require('express');
const bodyParser = require('body-parser');
const { WebhookClient } = require('dialogflow-fulfillment');

const app = express();
const port = 5000;

// Middleware để phân tích body JSON từ Dialogflow
app.use(bodyParser.json());

// Webhook endpoint nhận từ Dialogflow
app.post('/webhook', (req, res) => {
  const agent = new WebhookClient({ request: req, response: res });

  // Xử lý các intent từ Dialogflow
  function welcome(agent) {
    agent.add('Chào bạn! Tôi có thể giúp gì cho bạn hôm nay?');
  }

  function bookSearch(agent) {
    const query = agent.parameters.query;
    // Giả sử bạn có API để tìm sách, gọi API backend hoặc lấy dữ liệu từ cơ sở dữ liệu
    agent.add(`Bạn đang tìm sách có tên là "${query}".`);
  }

  let intentMap = new Map();
  intentMap.set('Default Welcome Intent', welcome);
  intentMap.set('BookSearch', bookSearch);  // Intent BookSearch được khai báo trên Dialogflow
  agent.handleRequest(intentMap);
});

app.listen(port, () => {
  console.log(`Webhook server đang chạy tại http://localhost:${port}`);
});
