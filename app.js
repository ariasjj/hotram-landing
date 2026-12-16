/* 한국어·베트남어만 공개. 일정·조건 문구를 같은 키로 맞춰 화면 순서를 유지한다. */
const copy = {
  ko: {
    markSub: "호찌민에서 1박 2일",
    navPlans: "일정 고르기",
    navRoute: "이동",
    navOffers: "오퍼",
    navAsk: "상담·예약",
    heroKicker: "호찌민에서 떠나는 호짬 1박 2일",
    heroTitle: "골프를 칠까요,\n수영장 곁에서 쉴까요?",
    heroQuestion: "누구와 어떻게 하루를 보낼지 먼저 고르면, 공식 안내와 예약으로 이어집니다.",
    heroCta: "내 일정 보기",
    heroPhoto: "호짬 리조트 항공사진",
    gateGolfTitle: "골프 1박 2일",
    gateGolfQ: "라운드 전날 묵을까, 당일 출발할까?",
    gateFamilyTitle: "아이와 수영장",
    gateFamilyQ: "수영 뒤 비가 오면 어디로 가지?",
    gateSoloTitle: "혼자 쉬는 주말",
    gateSoloQ: "수영장·저녁·다음 날 아침만 잡아도 충분합니다",
    filmEyebrow: "해안에서 하루",
    filmHint: "마음에 든 사진 아래에서 일정을 고릅니다. 마우스를 올리면 멈춥니다.",
    capIc: "인터컨티넨탈",
    capHi: "홀리데이 인",
    capIxora: "익소라",
    capGrand: "익소라 그랜드",
    capDine: "식당",
    capGolf: "더 블러프스",
    capPlay: "피클볼",
    capWell: "웰니스",
    capVillage: "인근 어촌",
    capPool: "수영장",
    golfEyebrow: "골프",
    golfTitle: "라운드 중심으로\n하루를 잡습니다",
    golfQuestion: "라운드 전날 묵을까, 당일 출발할까?",
    golfLead: "더 블러프스는 그렉 노먼이 만든 18홀입니다. 티타임·캐디·카트는 방문 전 공식 채널에서 확인합니다.",
    golfStep1: "전날: 티타임과 체크인 시간을 맞춥니다.",
    golfStep2: "당일: 조식 후 더 블러프스로 이동합니다.",
    golfStep3: "귀가: 셔틀·자차 중 조건을 먼저 확인합니다.",
    golfCap: "골프장과 클럽하우스 항공사진",
    golfSite: "골프 공식 사이트에서 티타임 확인",
    familyEyebrow: "가족",
    familyTitle: "수영장과\n실내 대비",
    familyQuestion: "수영 뒤 비가 오면 어디로 가지?",
    familyLead: "낮에는 수영장과 해변, 날씨가 바뀌면 단지 안 실내 시설과 식당으로 옮깁니다. 영업시간은 공식 안내가 최종입니다.",
    familyStep1: "오후: 체크인 후 수영장에서 시간을 보냅니다.",
    familyStep2: "비·더위: 실내 체험·웰니스·식당으로 옮깁니다.",
    familyStep3: "다음 날: 늦은 아침 후 호찌민으로 돌아갑니다.",
    familySite: "공식 체험·액티비티 안내",
    soloEyebrow: "혼자",
    soloTitle: "짧게 쉬고\n돌아와도 됩니다",
    soloQuestion: "수영장, 저녁 식사, 다음 날 아침만 잡아도 충분합니다.",
    soloLead: "체크인 → 수영장 → 단지 안 저녁 → 다음 날 여유 있는 아침. 빈 객실과 가격은 공식 예약에서 확인합니다.",
    soloStep1: "오후: 네 호텔 중 하나에 체크인합니다.",
    soloStep2: "저녁: 수영장 뒤 단지 안 식당에서 식사합니다.",
    soloStep3: "다음 날: 늦은 아침 후 도시로 돌아갑니다.",
    eveningEyebrow: "저녁 이후 · 선택",
    eveningTitle: "식탁 다음이\n어른의 밤입니다",
    eveningQuestion: "저녁 식사 다음, 어른의 밤을 더할까요?",
    eveningLead: "혼자 일정의 필수 코스가 아닙니다. 식탁 다음 선택일 뿐이며, 오늘 열리는지는 공식 안내가 최종입니다.",
    eveningCondition: "나이·신분증·입장 조건은 공식 안내를 따릅니다. 외국인은 만 18세, 베트남 국적은 만 21세와 별도 요건이 적용될 수 있습니다.",
    eveningWarn: "입장은 베트남 법령과 리조트 규정을 따릅니다. 이 페이지는 수익을 약속하지 않습니다. 한도를 정하고, 손실을 만회하려고 계속하지 마세요.",
    eveningLink: "나이·신분증·입장 조건 공식 확인",
    eveningPhoto: "카지노 슬롯머신 홀",
    dineSite: "공식 다이닝 안내",
    stayEyebrow: "숙소",
    stayTitle: "네 호텔,\n한 해안",
    stayLead: "객실 수와 전망은 바뀔 수 있습니다. 가격·잔여 객실·적용 기간은 공식 사이트에서 확인합니다.",
    s1t: "인터컨티넨탈 그랜드 호짬",
    s1d: "공식 소개 기준 538실. 사구 골프장 또는 바다 전망.",
    s2t: "홀리데이 인 리조트 호짬 비치",
    s2d: "공식 소개 기준 502실. 가족 휴양에 맞는 바다 전망.",
    s3t: "익소라 호짬 바이 퓨전",
    s3d: "단지 안 주거형 숙소. 편한 체류로 소개됩니다.",
    s4t: "익소라 그랜드 호짬",
    s4d: "레지던스·스위트·빌라 합쳐 공식 소개 기준 575실.",
    moveEyebrow: "이동",
    moveTitle: "호찌민에서\n셔틀로 가실 건가요?",
    moveLead: "공식 안내는 호찌민 중심까지 약 120km, 차로 약 2시간입니다. 교통에 따라 약 3시간이 걸릴 수 있습니다.",
    shuttleTitle: "투숙객 셔틀은 미리 좌석을 예약해야 합니다",
    shuttleBody: "투숙객 대상이며, 사전 예약이 필요하고, 좌석 상황에 따라 이용할 수 있습니다. ‘무료’만 보고 바로 탈 수 있다고 보지 마세요.",
    shuttleLink: "탑승 장소와 최신 시간표 확인",
    shuttleMeta: "확인 기준: 공식 How to get there 페이지 · 적용 안내는 공식 사이트 게시일을 따릅니다.",
    distanceTitle: "거리와 주변",
    distanceBody: "탄손낫 공항 약 130km(차로 약 2시간 30분). 붕따우 약 45km, 빈쩌우 온천 약 25km.",
    offersEyebrow: "공식 오퍼",
    offersTitle: "최신 숙박·패키지\n조건",
    offersLead: "할인율보다 적용 기간과 조건을 공식 페이지에서 확인하세요. 가격·잔여 여부는 공식 안내가 최종입니다.",
    offer1: "Introductory Stay Offer",
    offer2: "Play & Stay Package",
    offer3: "Family Passport",
    offersAll: "전체 Latest Offers 보기",
    offersMeta: "확인일: 2026-12-16 · 목록이 바뀌면 제목·링크·확인일만 갱신하면 됩니다.",
    askEyebrow: "다음 단계",
    askTitle: "상담과 예약은\n역할이 다릅니다",
    askLead: "일정은 QR로 바로 문의하고, 가격과 객실 조건은 호텔 공식 사이트에서 확인합니다.",
    askConsult: "내 일정 물어보기",
    askBook: "호텔 공식에서 객실 확인",
    askHint: "휴대폰으로 QR을 스캔하면 카카오톡·Zalo·텔레그램으로 연결됩니다.",
    qrKakao: "카카오톡",
    qrKakaoHint: "QR을 스캔해 친구 추가",
    qrZalo: "Zalo",
    qrZaloHint: "QR 스캔 또는 탭해서 열기",
    qrTelegram: "텔레그램",
    foot: "이 페이지는 더 그랜드 호짬의 공식 사이트가 아닙니다. 사진은 리조트·공식 소개 이미지를 사용합니다. 가격, 잔여 객실, 셔틀, 식당 시간은 공식 사이트가 최종입니다.",
    official: "호텔 공식 사이트"
  },
  vi: {
    markSub: "1 đêm 2 ngày từ TP.HCM",
    navPlans: "Chọn lịch trình",
    navRoute: "Di chuyển",
    navOffers: "Ưu đãi",
    navAsk: "Tư vấn · Đặt phòng",
    heroKicker: "Hồ Tràm 1 đêm 2 ngày từ Thành phố Hồ Chí Minh",
    heroTitle: "Đánh golf,\nhay nghỉ bên hồ bơi?",
    heroQuestion: "Chọn cách dành một ngày trước, rồi xem hướng dẫn chính thức và đặt phòng.",
    heroCta: "Xem lịch trình của tôi",
    heroPhoto: "Ảnh trên không khu nghỉ Hồ Tràm",
    gateGolfTitle: "Golf 1 đêm 2 ngày",
    gateGolfQ: "Ở trước vòng golf, hay đi trong ngày?",
    gateFamilyTitle: "Trẻ em và hồ bơi",
    gateFamilyQ: "Sau khi bơi trời mưa thì đi đâu?",
    gateSoloTitle: "Cuối tuần nghỉ một mình",
    gateSoloQ: "Hồ bơi · bữa tối · sáng hôm sau là đủ",
    filmEyebrow: "Một ngày ven biển",
    filmHint: "Chọn lịch trình ngay dưới ảnh bạn thích. Đưa chuột vào để dừng.",
    capIc: "InterContinental",
    capHi: "Holiday Inn",
    capIxora: "Ixora",
    capGrand: "Ixora Grand",
    capDine: "Nhà hàng",
    capGolf: "The Bluffs",
    capPlay: "Pickleball",
    capWell: "Wellness",
    capVillage: "Làng chài gần đó",
    capPool: "Hồ bơi",
    golfEyebrow: "Golf",
    golfTitle: "Sắp xếp ngày\nxoay quanh vòng golf",
    golfQuestion: "Ở trước vòng golf, hay đi trong ngày?",
    golfLead: "The Bluffs là sân 18 hố của Greg Norman. Giờ tee, caddie và xe điện cần xem kênh chính thức trước ngày đi.",
    golfStep1: "Hôm trước: khớp giờ tee và giờ nhận phòng.",
    golfStep2: "Trong ngày: ăn sáng rồi ra The Bluffs.",
    golfStep3: "Về: chọn xe đưa đón hoặc xe riêng sau khi xem điều kiện.",
    golfCap: "Ảnh trên không sân golf và clubhouse",
    golfSite: "Xem giờ tee trên trang golf chính thức",
    familyEyebrow: "Gia đình",
    familyTitle: "Hồ bơi và\nphương án trong nhà",
    familyQuestion: "Sau khi bơi trời mưa thì đi đâu?",
    familyLead: "Ban ngày ở hồ bơi và biển. Khi thời tiết đổi, chuyển sang tiện ích trong nhà và nhà hàng trong khu. Giờ mở cửa lấy theo trang chính thức.",
    familyStep1: "Chiều: nhận phòng rồi dành thời gian ở hồ bơi.",
    familyStep2: "Mưa hoặc nóng: chuyển sang trải nghiệm trong nhà, wellness, nhà hàng.",
    familyStep3: "Hôm sau: sáng thong thả rồi về Thành phố Hồ Chí Minh.",
    familySite: "Trải nghiệm và hoạt động chính thức",
    soloEyebrow: "Một mình",
    soloTitle: "Nghỉ ngắn\nrồi về cũng được",
    soloQuestion: "Hồ bơi, bữa tối và sáng hôm sau là đủ.",
    soloLead: "Nhận phòng → hồ bơi → ăn tối trong khu → sáng hôm sau thong thả. Phòng trống và giá xem trên trang đặt phòng chính thức.",
    soloStep1: "Chiều: nhận phòng một trong bốn khách sạn.",
    soloStep2: "Tối: sau hồ bơi, ăn tại nhà hàng trong khu.",
    soloStep3: "Hôm sau: sáng muộn rồi về phố.",
    eveningEyebrow: "Sau bữa tối · tùy chọn",
    eveningTitle: "Sau bàn ăn\nlà đêm người lớn",
    eveningQuestion: "Sau bữa tối, bạn muốn thêm một đêm cho người lớn?",
    eveningLead: "Đây không phải phần bắt buộc của lịch trình một mình. Chỉ là lựa chọn sau bàn ăn. Hôm nay có mở cửa lấy theo trang chính thức.",
    eveningCondition: "Tuổi, giấy tờ tùy thân và điều kiện vào cửa theo hướng dẫn chính thức. Khách nước ngoài từ 18 tuổi; công dân Việt Nam từ 21 tuổi và có thể cần thêm điều kiện.",
    eveningWarn: "Vào cửa theo luật Việt Nam và quy định khu nghỉ. Trang này không hứa thắng. Hãy đặt giới hạn và đừng chơi để gỡ thua.",
    eveningLink: "Xem tuổi · giấy tờ · điều kiện vào cửa",
    eveningPhoto: "Sảnh máy slot casino",
    dineSite: "Ẩm thực chính thức",
    stayEyebrow: "Lưu trú",
    stayTitle: "Bốn khách sạn,\nmột bờ biển",
    stayLead: "Số phòng và hướng nhìn có thể đổi. Giá, phòng trống và thời gian áp dụng xem trên trang chính thức.",
    s1t: "InterContinental Grand Ho Tram",
    s1d: "Theo giới thiệu chính thức: 538 phòng, nhìn cồn cát hoặc biển.",
    s2t: "Holiday Inn Resort Ho Tram Beach",
    s2d: "Theo giới thiệu chính thức: 502 phòng, nghỉ gia đình nhìn biển.",
    s3t: "Ixora Ho Tram by Fusion",
    s3d: "Chỗ ở kiểu nhà trong khu, kỳ nghỉ thoải mái.",
    s4t: "Ixora Grand Ho Tram",
    s4d: "575 căn residence, suite và villa theo giới thiệu chính thức.",
    moveEyebrow: "Di chuyển",
    moveTitle: "Bạn đi xe đưa đón\ntừ Thành phố Hồ Chí Minh?",
    moveLead: "Trang chính thức ghi khoảng 120 km và khoảng 2 giờ ô tô từ trung tâm. Tùy đường có thể khoảng 3 giờ.",
    shuttleTitle: "Xe đưa đón cho khách lưu trú cần đặt chỗ trước",
    shuttleBody: "Dành cho khách lưu trú, cần đặt trước, và tùy tình trạng ghế. Đừng hiểu là ai cũng lên xe ngay chỉ vì thấy chữ miễn phí.",
    shuttleLink: "Xem điểm đón và lịch mới nhất",
    shuttleMeta: "Nguồn: trang How to get there chính thức · theo ngày đăng trên trang chính thức.",
    distanceTitle: "Khoảng cách và xung quanh",
    distanceBody: "Tân Sơn Nhất khoảng 130 km (khoảng 2 giờ 30 phút). Vũng Tàu khoảng 45 km, suối khoáng Bình Châu khoảng 25 km.",
    offersEyebrow: "Ưu đãi chính thức",
    offersTitle: "Điều kiện lưu trú\nvà gói mới nhất",
    offersLead: "Hãy xem thời gian áp dụng và điều kiện trên trang chính thức, hơn là chỉ nhìn mức giảm giá. Giá và chỗ trống lấy theo trang chính thức.",
    offer1: "Introductory Stay Offer",
    offer2: "Play & Stay Package",
    offer3: "Family Passport",
    offersAll: "Xem tất cả Latest Offers",
    offersMeta: "Ngày kiểm tra: 2026-12-16 · Khi đổi ưu đãi, chỉ cần sửa tên · liên kết · ngày kiểm tra.",
    askEyebrow: "Bước tiếp",
    askTitle: "Tư vấn và đặt phòng\nlà hai việc khác nhau",
    askLead: "Hỏi lịch trình bằng QR. Giá và điều kiện phòng xem trên trang chính thức của khách sạn.",
    askConsult: "Hỏi lịch trình của tôi",
    askBook: "Xem phòng trên trang chính thức",
    askHint: "Quét QR trên điện thoại để mở KakaoTalk, Zalo hoặc Telegram.",
    qrKakao: "KakaoTalk",
    qrKakaoHint: "Quét QR để kết bạn",
    qrZalo: "Zalo",
    qrZaloHint: "Quét QR hoặc chạm để mở",
    qrTelegram: "Telegram",
    foot: "Đây không phải trang chính thức của The Grand Ho Tram. Ảnh dùng hình khu nghỉ và giới thiệu chính thức. Giá, phòng trống, xe đưa đón và giờ nhà hàng lấy theo trang chính thức.",
    official: "Trang chính thức của khách sạn"
  }
};

const publicLangs = ["ko", "vi"];
const hashPlans = {
  golf: "golf",
  family: "family",
  solo: "solo",
  evening: "evening",
  gates: "gates",
  route: "route",
  offers: "offers",
  ask: "ask",
  top: "top"
};

function applyLanguage(lang) {
  const safeLang = publicLangs.includes(lang) ? lang : "ko";
  const text = copy[safeLang];
  document.documentElement.lang = safeLang === "vi" ? "vi" : "ko";
  document.documentElement.dataset.lang = safeLang;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = text[node.dataset.i18n];
    if (typeof value === "string") node.textContent = value;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((node) => {
    const value = text[node.dataset.i18nAlt];
    if (typeof value === "string") node.alt = value;
  });
  document.querySelectorAll("[data-set-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.setLang === safeLang));
  });
  try {
    localStorage.setItem("hotram-lang", safeLang);
  } catch (error) {
    /* 저장이 막혀도 화면 전환은 유지한다. */
  }
}

function openHashTarget() {
  const key = (location.hash || "").replace("#", "");
  const id = hashPlans[key];
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function watchReveals() {
  const nodes = document.querySelectorAll(".schedule-copy.reveal");
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );
  nodes.forEach((node) => observer.observe(node));
}

document.querySelectorAll("[data-set-lang]").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.setLang));
});

window.addEventListener("hashchange", openHashTarget);

let saved = "ko";
try {
  saved = localStorage.getItem("hotram-lang") || "ko";
} catch (error) {
  saved = "ko";
}
if (saved === "zh") saved = "ko";
applyLanguage(publicLangs.includes(saved) ? saved : "ko");
watchReveals();
openHashTarget();
