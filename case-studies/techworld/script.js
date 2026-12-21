// Tech World case study data: chat replay and gallery. Behaviour lives in assets/js/case-study.js.
// Messages are copied from the redacted Telegram screenshots of the tests. The test customer's
// name, phone and address are left out; demo products and prices only.
(() => {
  const RECEIVED = 'استلمت الطلب ✅';

  const chats = {
    order: {
      desc: 'A customer asks for earbuds in Egyptian Arabic, orders, confirms the summary, and confirms delivery with one tap. No one at the store touched the order.',
      steps: [
        { from: 'user', ar: 'سلام عليكم', en: 'Hello.' },
        { from: 'user', ar: 'عايز اطلب منتج سماعات', en: 'I want to order headphones.' },
        { from: 'bot', ar: 'وعليكم السلام ورحمة الله، أهلاً بيكي! منورة في Tech World يا فندم.\n\nأقدر أساعدك في إيه النهاردة؟ بتدوري على منتج معين أو محتاجة تعرفي مواصفات حاجة عندنا؟',
          en: 'Welcome to Tech World! How can I help today? Are you looking for a specific product or its specs?' },
        { from: 'user', ar: 'بدور على ايربودز', en: 'I\'m looking for earbuds.' },
        { from: 'bot', ar: 'عندنا اختيارات ممتازة للسماعات:\n\n1. AirPods Pro (2nd Generation): بسعر 8,900 جنيه، وتتميز بعزل فعال للضوضاء وعلبة شحن USB-C.\n2. Samsung Galaxy Buds 2 Pro: بسعر 6,200 جنيه، صوت عالي الدقة ومقاومة للماء.\n3. Anker Soundcore Life Q30: بسعر 3,800 جنيه، سماعة فوق الأذن بعزل صخب وبطارية بتعيش 40 ساعة.\n4. Sony WH-1000XM5: بسعر 15,800 جنيه، الأفضل عالمياً في عزل الضوضاء وراحة فائقة.\n\nأي واحدة فيهم حابة تعرفي عنها تفاصيل أكتر؟',
          en: 'Four options from the live inventory, with real prices: AirPods Pro 2 (8,900 EGP), Galaxy Buds 2 Pro (6,200), Anker Soundcore Life Q30 (3,800), Sony WH-1000XM5 (15,800). Which one would you like to know more about?' },
        { from: 'user', ar: 'عايز اعمل اوردر رقم ١', en: 'I want to order number 1.' },
        { from: 'bot', ar: 'تمام، اختيار موفق لـ AirPods Pro (2nd Generation).\n\nعشان نأكد الطلب، محتاج منك من فضلك:\n1. رقم الموبايل للتواصل.\n2. عنوان التوصيل بالتفصيل (المحافظة/المنطقة/الشارع/رقم العمارة).\n3. الكمية المطلوبة.\n\nبمجرد ما تبعتي البيانات دي، هعرضلك ملخص الطلب والإجمالي النهائي (سعر المنتج + 100 جنيه مصاريف الشحن) عشان تأكدي الطلب.',
          en: 'Great choice. To place the order I need your mobile number, full delivery address and quantity. Then I\'ll show the summary and final total (price + 100 EGP shipping) for you to confirm.' },
        { sys: 'Customer sends phone, address and quantity (hidden here)' },
        { from: 'bot', ar: 'طلبك هو:\n- المنتج: AirPods Pro (2nd Generation) - قطعة واحدة.\n- السعر: 8,900 جنيه.\n- مصاريف الشحن: 100 جنيه.\n- الإجمالي النهائي: 9,000 جنيه.\n\nهل تأكدي الطلب عشان أبدأ في تنفيذه؟',
          en: 'Your order: 1 × AirPods Pro 2, 8,900 EGP + 100 EGP shipping = 9,000 EGP. Do you confirm?' },
        { from: 'user', ar: 'اه أكد الطلب', en: 'Yes, confirm the order.' },
        { from: 'bot', ar: 'تمام، تم تأكيد طلبك بنجاح!\n\nرقم الطلب الخاص بيكي هو:\nORD-1797781830393-630\n\nجاري معالجة الطلب، شكراً لاختيارك Tech World!',
          en: 'Your order is placed. Order number ORD-1797781830393-630. It is being processed.' },
        { sys: 'Order Processing checks price and stock, reserves the stock and confirms' },
        { from: 'bot', ar: '✅ طلبك ORD-1797781830393-630 اتأكد وجاري تجهيزه للشحن!\nالإجمالي: 9000.00 جنيه (شامل الشحن)\nالتوصيل خلال 2-5 أيام عمل.\n\nأول ما الطلب يوصلك، دوس على الزرار تحت علشان نأكد الاستلام 👇',
          en: 'Order confirmed and being prepared: 9,000 EGP including shipping, delivery in 2–5 working days. When it arrives, tap the button below.',
          kb: [RECEIVED] },
        { tap: RECEIVED, label: 'Customer tapped “I received my order”' },
        { from: 'bot', ar: 'شكراً لتأكيدك! تم تسجيل استلام الطلب ORD-1797781830393-630 ✅\nنتمنى المنتج يعجبك، ولو احتجت أي حاجة إحنا موجودين.',
          en: 'Thanks! Delivery of the order is recorded. The order is now Delivered and the owner is notified.' }
      ]
    },
    sales: {
      desc: 'The owner asks the same bot for /sales. The report comes straight from SQL, not from the AI, so the numbers always match the database (demo orders plus one real test order).',
      steps: [
        { from: 'user', text: '/sales' },
        { from: 'bot', mono: true, ar: 'تقرير المبيعات (5 طلب مؤكد)\n\nORD-DEMO-001 | 12-12 | Delivered\n 1 x iPhone 15 Pro Max…   52,000\n     Shipping                100\n     Total                52,100\n--------------------------------\nORD-DEMO-002 | 12-14 | Shipped\n 2 x AirPods Pro (2nd …   17,800\n     Shipping                100\n     Total                17,900\n--------------------------------\nORD-DEMO-003 | 12-16 | Pending\n 1 x Anker Power Bank …    2,400\n 2 x SanDisk 128GB Ult…    1,300\n     Shipping                100\n     Total                 3,800\n--------------------------------\nORD-DEMO-004 | 12-19 | Pending\n 1 x Logitech MX Maste…    4,600\n     Shipping                100\n     Total                 4,700\n--------------------------------\nORD-1797781830393-630 | 12-20 | Delivered\n 1 x AirPods Pro (2nd …    8,900\n     Shipping                100\n     Total                 9,000\n--------------------------------\nProducts                  87,000\nShipping                     500\nREVENUE                   87,500',
          en: 'Sales report (5 confirmed orders): every order with its items, shipping and total, then products 87,000 + shipping 500 = revenue 87,500 EGP.' },
        { from: 'user', text: '/stock' },
        { from: 'bot', mono: true, ar: 'المخزون - 20 منتج | 0 محتاج إعادة تخزين\n\n#  Product            Qty   Price\n--------------------------------\n1  iPhone 15 Pro Max…  14  52,000\n2  Samsung Galaxy S2…  12  48,500\n3  Xiaomi Redmi Note…  25  13,500\n4  MacBook Air M2 13…   8  55,000\n5  Dell Inspiron 15 …  10  25,900\n…\n20 Sony WH-1000XM5 W…   9  15,800\n--------------------------------\nUnits in stock               402\nStock value (EGP)      3,928,500',
          en: 'Inventory: 20 products, 0 need restocking. Quantity and price per product (shortened here), 402 units, stock value 3,928,500 EGP. Low stock is checked against each product\'s own threshold.' }
      ]
    },
    post: {
      desc: 'The owner publishes a Facebook post from Telegram. Nothing goes out before a preview and a one-time confirm code.',
      steps: [
        { from: 'user', text: '/post Facebook now' },
        { from: 'bot', ar: 'PREVIEW — جاهز للموافقة (لم يتم النشر بعد)\nPlatform: FACEBOOK\nMode: نشر فوري (Publish Now)\nImage: بدون صورة (نص فقط)\n\nالنص النهائي:\n🔥 عرض لفترة محدودة من Tech World! 🔥\n\nاستمتع بخصم 10% على جميع المنتجات في المتجر! لا تفوت الفرصة لتطوير أجهزتك واقتناء أحدث التقنيات بأسعار مميزة.\n\nزورونا الآن واكتشفوا كل ما هو جديد! 💻📱\n\n#TechWorld #تسوق_أونلاين #تكنولوجيا #عروض #خصومات\n\nللموافقة والنشر ابعت:\n/confirm 453087\nللإلغاء: /cancel',
          en: 'Preview, not published yet: Facebook, publish now, text only. The final text is a limited-time 10% offer. Send /confirm 453087 to publish or /cancel.' },
        { from: 'user', text: '/confirm 453087' },
        { from: 'bot', ar: 'تم النشر الفعلي على الصفحة بنجاح!\nBuffer Post ID: 6b2808ca1ade8fa540abcc2d\nPlatform: facebook\nImage Attached: لا (نص فقط)\nStatus: sent\nSent At (UTC): 2026-12-20T16:56:47.047Z',
          en: 'Published to the Facebook page through Buffer. The real result is saved in the social media calendar.' }
      ]
    },
    handoff: {
      desc: 'A customer has a problem and asks for a person. The owner gets an instant alert with the reason and the action needed; when the customer says it is solved, the follow-up closes itself.',
      steps: [
        { from: 'user', ar: 'عندى مشكله فى الاوردر و محتاج اتواصل مع حد فى خدمة العملاء', en: 'I have a problem with my order and need to talk to customer service.' },
        { from: 'user', ar: 'عايز اتواصل مع الاونر', en: 'I want to talk to the owner.' },
        { sys: 'In the owner\'s chat' },
        { from: 'bot', ar: 'تنبيه: عميل تليجرام محتاج متابعة فورية!\nالعميل: ▇▇▇▇\nتليجرام: ▇▇▇▇\nطلب: ▇▇▇▇\nالسبب: العميل يطلب التواصل مع المالك لحل مشكلة في الأوردر.\nالمطلوب: التواصل مع العميل بخصوص مشكلة في الأوردر وطلب العميل التواصل مع المالك.\nرسالة العميل: عايز اتواصل مع الاونر',
          en: 'Alert: a Telegram customer needs follow-up now. Customer, Telegram account and order (hidden here), the reason, the action required, and the customer\'s own words.' },
        { sys: 'Later, back in the customer\'s chat' },
        { from: 'user', ar: 'تمام تم التواصل معايا من الإدارة و المشكلة اتحلت', en: 'OK, the management contacted me and the problem is solved.' },
        { from: 'bot', ar: 'الحمد لله، مبسوط جداً إن المشكلة اتحلت. شكراً لتواصلك معانا، وأنا موجود دايماً لو احتجتي أي حاجة تانية في المستقبل. نورتي Tech World!',
          en: 'Glad the problem is solved. Thanks for reaching out, I\'m always here if you need anything else.' },
        { sys: 'In the owner\'s chat' },
        { from: 'bot', ar: 'العميل أكد إن المشكلة اتحلت ✅\nالعميل: ▇▇▇▇\nتليجرام: ▇▇▇▇\nالمتابعة: FU-1797794557053-129 (ORD-1797781830393-630) ← Resolved\nملاحظة العميل: تم التواصل مع العميل من الإدارة والمشكلة اتحلت.',
          en: 'The customer confirmed the problem is solved. The follow-up is now Resolved, with the customer\'s words saved as the note.' }
      ]
    }
  };

  const groups = [
    { title: 'Owner dashboard', cls: 'gal--3', items: [
      ['01-dashboard-light.jpg', 'Owner dashboard: revenue, orders, customers, open follow-ups, sales by product and latest posts'],
      ['02-dashboard-dark.jpg', 'The same dashboard in dark mode'],
      ['03-dashboard-orders-stock.jpg', 'Latest orders with order and delivery status, and stock (lowest first)']
    ]},
    { title: 'Telegram', cls: 'gal--3', chat: true, items: [
      ['04-owner-sales-report.png', '/sales: every confirmed order and the revenue total, straight from SQL'],
      ['05-owner-stock-report.png', '/stock: quantity, price, units and stock value'],
      ['06-owner-facebook-publish.png', 'Post preview, /confirm code, then a real publish through Buffer'],
      ['07-owner-handoff-alert.png', 'Human handoff: instant owner alert with reason and required action (personal data hidden)'],
      ['08-customer-followup-resolved.jpg', 'The customer says the problem is solved'],
      ['09-owner-followup-resolved.png', 'Owner alert: follow-up marked Resolved'],
      ['10-error-monitor.png', 'Error Monitor: any failing workflow reaches the owner within seconds (intentional test)']
    ]},
    { title: 'n8n workflows', cls: '', items: [
      ['11-n8n-main-bot.png', 'Main bot: owner and customer paths, reports, social publishing and the delivery button'],
      ['12-n8n-ai-agents.png', 'The two AI agents (customer and owner), each with its own SQL tools, memory and fallback model'],
      ['13-n8n-order-processing.png', 'Order Processing: validate items, price and stock, reserve stock and confirm, or send to review'],
      ['14-n8n-inventory-alerts.png', 'Inventory Alerts: daily low-stock check']
    ]}
  ];

  window.CASE_STUDY = { chats, first: 'order', groups };
})();
