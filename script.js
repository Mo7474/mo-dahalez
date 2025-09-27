const elResult = document.getElementById('result');
document.getElementById('confirmBtn').addEventListener('click', onConfirm);

function onConfirm(){
  const chosen = document.querySelector('input[name="suspect"]:checked');
  if(!chosen){
    showFail(["اختر اسمًا واحدًا أولًا."]); return;
  }
  const key = chosen.value;
  if(key === 'yasser' || key === 'mohannad'){
    showOk(key);
  } else {
    showFail(reasons[key] || []);
  }
}

function showFail(lines){
  elResult.className = "result fail";
  const why = (lines && lines.length)
    ? `<ul>${lines.map(t=>`<li>${t}</li>`).join('')}</ul>`
    : '';
  elResult.innerHTML = `
    <div class="big">لو كان للمجني عليه صوت… لقال لك الآن: لقد خذلتني.</div>
    ${why}
  `;
  elResult.hidden = false;
}

function showOk(key){
  elResult.className = "result ok";
  const headline = (key === 'yasser')
    ? "أحسنت… وصلت إلى يد الجاني."
    : "أحسنت… أمسكت بالعقل الذي حرّك الخيوط.";
  const note = (key === 'yasser')
    ? "تابع الدليل لتكملة المشهد وكشف المٌحرِّض."
    : "تبقى خطوة أخيرة: تأكيد المنفّذ لإكتمال العدالة.";
  elResult.innerHTML = `
    <div class="big">${headline}</div>
    <div>${note}</div>
  `;
  elResult.hidden = false;
}

const reasons = {
  "sara": [
    "الكاميرات تُثبت وجودها بالكواليس زمن الواقعة.",
    "الرسائل العاطفية متوترة لكنها لا تتضمن تهديدًا مباشرًا.",
    "لا بصمات لها على أداة الجريمة."
  ],
  "adham": [
    "تواجده بالكواليس ثابت بشهود متعددين.",
    "لا دافع مالي أو تهديدات معروفة."
  ],
  "hat": [
    "تبيّن لاحقًا أنه كان يُصوِّر إعلانًا ترويجيًا خارج سياق الحفل.",
    "لا علاقة له بمسرح الجريمة."
  ]
};