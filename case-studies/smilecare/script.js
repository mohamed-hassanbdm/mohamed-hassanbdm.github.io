// SmileCare case study data: chat replay and gallery. Behaviour lives in assets/js/case-study.js.
(() => {
  const CONFIRM = 'تأكيد الحجز';
  const CANCEL = 'إلغاء الطلب';

  // Messages follow the bot's real replies from Telegram testing (demo names and numbers only).
  const chats = {
    booking: {
      desc: 'A patient books a check-up. The bot checks who is working, collects the details, and books nothing until the patient presses Confirm.',
      steps: [
        { from: 'user', ar: 'عايز احجز النهاردة الساعة 3', en: 'I want to book today at 3.' },
        { from: 'bot', ar: 'النهارده الأحد (20 ديسمبر 2026). الدكاترة الشغالين النهارده هما د. ديمو وان (أسنان عامة) ود. ديمو تو (تقويم). الساعة 3 العصر (15:00) متاحة.\n\nتحب تحجز إيه (مثلاً كشف استشارة أو تنظيف) ومع أي دكتور؟ ومحتاج اسمك ورقم تليفونك.',
          en: 'Today is Sunday, 20 December 2026. Working today: Dr. Demo One (general dentistry) and Dr. Demo Two (orthodontics). 3 PM (15:00) is free.\nWhat would you like to book, and with which doctor? I also need your name and phone number.' },
        { from: 'user', ar: 'احجزلى مع ديمو وان كشف الاسم محمود ياسر التليفون 01000000998', en: 'Book me a check-up with Demo One. Name: Mahmoud Yasser, phone 01000000998.' },
        { from: 'bot', ar: '📋 ملخص طلب الحجز\nلم يتم الحجز بعد\n\n👤 الاسم: محمود ياسر\n📱 الهاتف: 01000000998\n🦷 الخدمة: Check-up and Consultation\n⏱️ مدة الكشف: 30 دقيقة\n💰 سعر الخدمة: 300 جنيه\n🩺 الطبيب: Dr. Demo One\n📅 التاريخ: 20-12-2026\n🕒 الموعد: 15:00 بتوقيت القاهرة\n\nالتأكيد خلال 10 دقائق حسب التوافر.\nأي رسالة جديدة تلغي الطلب.',
          en: 'Booking summary (not booked yet): check-up, 30 min, 300 EGP, Dr. Demo One, 20 Dec 2026 at 15:00 Cairo time. Confirm within 10 minutes; any new message cancels the request.',
          kb: [CONFIRM, CANCEL] },
        { tap: CONFIRM, label: 'Patient tapped “Confirm booking”' },
        { from: 'bot', ar: '✅ تم تأكيد الحجز\n🩺 الطبيب: Dr. Demo One\n📅 التاريخ: 20-12-2026\n🕒 الساعة: 15:00 بتوقيت القاهرة',
          en: 'Booking confirmed: Dr. Demo One, 20 Dec 2026, 15:00 Cairo time.' },
        { sys: 'Later: 3 hours before the appointment' },
        { from: 'bot', ar: '🦷 تذكير من SmileCare\nموعدك بعد 3 ساعات\nالطبيب: Dr. Demo One\nالخدمة: Check-up and Consultation\nالموعد: 20-12-2026 15:00 بتوقيت القاهرة',
          en: 'Reminder from SmileCare: your appointment with Dr. Demo One is in 3 hours (check-up, 20 Dec 2026, 15:00).' }
      ]
    },
    rule: {
      desc: 'The bot greets in the patient\'s language, then applies a clinic rule: orthodontic consultations are only booked with the orthodontist.',
      steps: [
        { from: 'user', text: 'Hello' },
        { from: 'bot', text: 'Welcome to SmileCare Dental Clinic 😊 I\'m Smiley, the clinic\'s virtual assistant. I can help you book or cancel an appointment, or tell you about our services and prices.\n\nHello Mahmoud! How can I help you today?' },
        { from: 'user', ar: 'عايز استشارة تقويم بكرة مع دكتور ديمو وان', en: 'I want an orthodontic consultation tomorrow with Dr. Demo One.' },
        { from: 'bot', ar: 'يا محمود، استشارة التقويم مخصصة لطبيب أسنان تخصص تقويم زي دكتور ديمو تو، لأن دكتور ديمو وان تخصص عام.\n\nتحب تحجز استشارة التقويم بكرة مع دكتور ديمو تو؟',
          en: 'Mahmoud, orthodontic consultations are only with an orthodontist like Dr. Demo Two, because Dr. Demo One is a general dentist.\nWould you like to book it tomorrow with Dr. Demo Two?' }
      ]
    },
    reschedule: {
      desc: 'Reception moves an appointment in the dashboard. The patient refuses the new time, keeps the old slot, and picks another one; the old booking is cancelled automatically.',
      steps: [
        { sys: 'Reception moved the appointment in the dashboard' },
        { from: 'bot', ar: '🔔 تعديل في ميعادك – عيادة SmileCare\nنعتذر لحضرتك، العيادة اضطرت تعدّل ميعادك:\n\n❌ الميعاد السابق: 20-12-2026 15:00 – Dr. Demo One\n✅ الميعاد الجديد: 20-12-2026 16:00 – Dr. Demo One\n🦷 الخدمة: Check-up and Consultation\n(المواعيد بتوقيت القاهرة)\n\nالميعاد الجديد مناسب لحضرتك؟',
          en: 'Change to your appointment: the clinic had to move it from 20 Dec 15:00 to 20 Dec 16:00 with Dr. Demo One. Does the new time work for you?',
          kb: ['✅ مناسب', '❌ مش مناسب'] },
        { tap: '❌ مش مناسب', label: 'Patient tapped “Not suitable”' },
        { from: 'bot', ar: '🙏 نعتذر جدًا عن التغيير.\nميعادك الحالي (20-12-2026 16:00 مع Dr. Demo One) هيفضل محجوز لحضرتك لحد ما تختار ميعاد يناسبك.\n\nاكتبلي اليوم والوقت اللي يناسبوك وأنا أشوفلك المتاح.\nأول ما تأكد الميعاد الجديد، الميعاد الحالي هيتلغي تلقائيًا.',
          en: 'Sorry about the change. Your current slot stays booked until you pick one that suits you. Tell me a day and time; once you confirm, the current slot is cancelled automatically.' },
        { from: 'user', ar: 'بكره الساعه ٤', en: 'Tomorrow at 4.' },
        { from: 'bot', ar: '📋 ملخص طلب الحجز\nلم يتم الحجز بعد\n\n👤 الاسم: محمود ياسر\n📱 الهاتف: 01000000998\n🦷 الخدمة: Check-up and Consultation\n⏱️ مدة الكشف: 30 دقيقة\n💰 سعر الخدمة: 300 جنيه\n🩺 الطبيب: Dr. Demo One\n📅 التاريخ: 21-12-2026\n🕒 الموعد: 16:00 بتوقيت القاهرة\n\nالتأكيد خلال 10 دقائق حسب التوافر.\nأي رسالة جديدة تلغي الطلب.',
          en: 'Booking summary (not booked yet): check-up with Dr. Demo One, 21 Dec 2026 at 16:00.',
          kb: [CONFIRM, CANCEL] },
        { tap: CONFIRM, label: 'Patient tapped “Confirm booking”' },
        { from: 'bot', ar: '✅ تم تأكيد الحجز\n🩺 الطبيب: Dr. Demo One\n📅 التاريخ: 21-12-2026\n🕒 الساعة: 16:00 بتوقيت القاهرة\n🎫 ترتيب موعدك الحالي: 3\n♻️ ميعادك السابق اتلغى تلقائيًا.\nقد يتغيّر ترتيبك بين مواعيد العيادة في هذا اليوم بسبب حجوزات أو إلغاءات لاحقة.',
          en: 'Confirmed: 21 Dec 2026, 16:00. You are number 3 that day. Your previous appointment was cancelled automatically.' }
      ]
    }
  };

  const groups = [
    { title: 'Dashboard', cls: 'gal--3', items: [
      ['02-reception-overview.png', 'Reception overview: booking stats and upcoming appointments, with a badge for a patient who rejected a change'],
      ['03-reception-appointments.png', 'Reception: search, filter, add, edit and cancel bookings'],
      ['04-reception-appointments-list.png', 'Full appointments list, including cancelled bookings'],
      ['05-doctor1-overview.png', 'Doctor view: each doctor sees only their own numbers'],
      ['06-doctor1-upcoming.png', 'Doctor view: upcoming appointments for the day'],
      ['07-doctor1-appointments.png', 'Doctor view: own appointments with filters'],
      ['08-doctor2-overview.png', 'Second doctor (orthodontist) overview'],
      ['10-doctor-cannot-edit.png', 'Doctors can see their bookings but cannot edit them'],
      ['11-services-prices.png', 'Services and prices, read live from the database']
    ]},
    { title: 'Telegram', cls: 'gal--3', chat: true, items: [
      ['12-telegram-greeting-ar.png', 'Greeting in Egyptian Arabic'],
      ['13-telegram-greeting-en.png', 'Greeting in English'],
      ['15-telegram-booking-flow.png', 'Booking chat: availability, details, summary'],
      ['16-telegram-booking-confirm.png', 'Summary with Confirm / Cancel buttons, then confirmation'],
      ['14-telegram-ortho-rule.png', 'Business rule: orthodontics only with the orthodontist'],
      ['19-telegram-reschedule-buttons.png', 'Reschedule notice with OK / Not OK buttons'],
      ['17-telegram-patient-reminder.png', 'Patient reminder 3 hours before'],
      ['18-telegram-doctor-schedule.png', 'Doctor\'s daily schedule at 08:00']
    ]},
    { title: 'n8n workflows', cls: '', items: [
      ['20-n8n-main-bot.png', 'Main bot: AI Agent with booking tools and a button handler'],
      ['21-n8n-reschedule-notifications.png', 'Reschedule notifications, checked every minute'],
      ['22-n8n-daily-doctor-schedule.png', 'Daily doctor schedule at 08:00 Cairo time'],
      ['23-n8n-patient-reminders.png', 'Patient appointment reminders']
    ]}
  ];

  window.CASE_STUDY = { chats, first: 'booking', groups };
})();
