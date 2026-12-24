import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  Mic,
  Square,
  RotateCcw,
  Check,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Calendar,
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  Headphones,
  FileText,
  Sparkles,
  Trash2,
  Play,
  User,
  LogOut,
  LogIn,
  UserPlus
} from 'lucide-react';

// Bảng màu Pastel Pop lấy cảm hứng từ thiết kế Neo-Soft
const PASTEL_STYLES = [
  { bg: 'bg-[#FFE1EC]', accent: 'text-[#9D174D]', badge: 'bg-[#FBCFE8]', bar: 'bg-[#EC4899]' },
  { bg: 'bg-[#DCFCE7]', accent: 'text-[#166534]', badge: 'bg-[#BBF7D0]', bar: 'bg-[#22C55E]' },
  { bg: 'bg-[#FEF3C7]', accent: 'text-[#92400E]', badge: 'bg-[#FDE68A]', bar: 'bg-[#F59E0B]' },
  { bg: 'bg-[#E0E7FF]', accent: 'text-[#3730A3]', badge: 'bg-[#C7D2FE]', bar: 'bg-[#6366F1]' },
  { bg: 'bg-[#FCE7F3]', accent: 'text-[#831843]', badge: 'bg-[#F9A8D4]', bar: 'bg-[#DB2777]' },
  { bg: 'bg-[#E0F2FE]', accent: 'text-[#075985]', badge: 'bg-[#BAE6FD]', bar: 'bg-[#0EA5E9]' },
  { bg: 'bg-[#F3E8FF]', accent: 'text-[#6B21A8]', badge: 'bg-[#E9D5FF]', bar: 'bg-[#A855F7]' },
  { bg: 'bg-[#FFEDD5]', accent: 'text-[#9A3412]', badge: 'bg-[#FED7AA]', bar: 'bg-[#F97316]' },
  { bg: 'bg-[#ECFCCB]', accent: 'text-[#3F6212]', badge: 'bg-[#D9F99D]', bar: 'bg-[#84CC16]' }
];

// Toàn bộ dữ liệu bài học (Bài 2 -> Bài 12)
const LESSONS_DATA = [
  {
    id: '2',
    title: 'Bài 2: 출입국 (Xuất nhập cảnh)',
    type: 'Biên dịch',
    parts: [
      {
        id: '2-1',
        title: 'Bài dịch 1: Chính sách miễn thị thực Việt Nam',
        isInterpretation: false,
        note: '수신 >< 발신 | 단수: single | 복수: multi',
        items: [
          {
            vi: 'Từ ngày 15/3/2022, Việt Nam đã ban hành chính sách miễn thị thực nhập cảnh cho công dân 13 nước trong đó có Hàn Quốc.',
            ko: '베트남은 2022년 3월 15일부터 한국을 포함한 13개국 국민의 비자 면제 정책을 시행한다고 발표했다.'
          },
          {
            vi: 'Theo đó, nếu đáp ứng đủ các điều kiện theo quy định của Pháp luật Việt Nam, công dân của Hàn Quốc được nhập cảnh với thời hạn tạm trú 15 ngày kể từ ngày nhập cảnh, không phân biệt loại hộ chiếu, mục đích nhập cảnh.',
            ko: '이에 따라 한국인은 베트남 법에 규정된 모든 조건을 충족하면 여권 종류와 입국 목적에 상관없이 입국일로부터 15일간/동안 비자 없이 임시 체류가 가능하다.'
          },
          {
            vi: 'Hiện chính sách miễn thị thực khi nhập cảnh này sẽ có hiệu lực đến hết ngày 14/3/2025 và sẽ được xem xét gia hạn theo quy định của pháp luật Việt Nam.',
            ko: '현재의 비자 면제 정책은 2025년 3월 14일까지 효력이 있고 베트남 법률에 따라 검토하여 연장할 수 있다.'
          },
          {
            vi: 'Nếu muốn lưu trú dài hạn, công dân Hàn Quốc có thể xin thị thực tại Đại sứ quán Việt Nam ở Hàn Quốc hoặc ngay tại cửa khẩu quốc tế của Việt Nam (ví dụ: sân bay quốc tế Nội Bài, Đà Nẵng, Tân Sơn Nhất).',
            ko: '만약 장기 체류를 원할 경우, 한국인은 주한 베트남 대사관 또한 노이바이, 떤선녓, 다낭 국제공항의 입국장 내 비자 발급 카운터에서 비자를 신청할 수 있다.'
          },
          {
            vi: 'Đối với trường hợp nhập cảnh bằng visa do Đại sứ quán Việt Nam tại Hàn Quốc cấp, công dân Hàn Quốc chỉ cần chuẩn bị sẵn Hộ chiếu còn thời hạn tối thiểu 06 tháng, không bị rách nát hoặc mờ số và có dán visa Việt Nam.',
            ko: '주한 베트남 대사관에서 발급받은 비자로 입국할 경우, 최소 기간이 6개월 이상이고 찢어지거나 번호가 흐릿하지 않은 여권을 준비해야 하며 여권에 베트남 비자가 붙어 있어야 한다.'
          },
          {
            vi: 'Đối với trường hợp nhập cảnh theo hình thức xin visa tại sân bay, công dân Hàn Quốc cần có công văn nhập cảnh (mẫu NA2) được cấp bởi Cục quản lý xuất nhập cảnh - Bộ Công An nước Cộng hòa Xã hội Chủ nghĩa Việt Nam.',
            ko: '공항에서 도착비자로 입국할 경우, 한국인은 베트남 사회주의 공화국 공안부 - 출입국 관리사무소에서 발급한 입국허가서 (NA2 양식)를 준비해야 한다.'
          },
          {
            vi: 'Trong công văn này ghi rõ sự bảo lãnh của các đối tượng gồm: (1) thân nhân của người Hàn Quốc tại Việt Nam, (2) Công ty hoặc tổ chức tại Việt Nam bảo lãnh với mục đích thương mại, công tác, khảo sát thị trường... và (3) một công ty du lịch bảo lãnh với mục đích tham quan du lịch Việt Nam.',
            ko: '이 문서에는 (1) 베트남 내 한국인 친척의 보증, (2) 무역, 출장, 시장조사 목적의 방문에 대한 베트남 또는 기관의 보증, (3) 베트남 관광 목적 방문에 대한 여행사의 보증이 명시되어 있다.'
          }
        ]
      },
      {
        id: '2-2',
        title: 'Bài dịch 2: Hướng dẫn điền mẫu NA2 (NA2 양식을 기입 안내)',
        isInterpretation: false,
        note: '04/2015/TT-BCA 시행규칙에 따라 발행 | 2015년 01월 05일',
        items: [
          {
            vi: 'Mục (1) góc trái trên cùng: Ghi rõ tên công ty, tổ chức bảo lãnh, địa chỉ trụ sở và số điện thoại.',
            ko: '상단 좌측 (1)번 항목: 보증 회사·단체의 명칭, 본사 주소 및 전화번호 정확히 기입합니다.'
          },
          {
            vi: 'Mục (1) ở dưới: Viết hoa tên công ty đúng quy định và ghi rõ số lượng khách.',
            ko: '하단 (1)번 항목: 회사명을 규정에 맞게 대문자로 쓰고 초청 인원 수를 명시합니다.'
          },
          {
            vi: 'Ô thông tin khách: Ghi thông tin như trong hộ chiếu và nghề nghiệp, chức vụ hiện tại.',
            ko: '외국인 정보란: 현재 직업과 직위, 여권과 동일한 정보 (여권상의 정보)를 기입합니다.'
          },
          {
            vi: 'Phần ghi nhập cảnh: Ghi rõ được nhập cảnh Việt Nam một lần hoặc nhiều lần, từ ngày tháng năm nào đến ngày tháng năm nào.',
            ko: '입국 정보란: 베트남 입국이 처음인지 여러 번인지, 언제부터 언제까지 입국했는지 기입합니다 / 베트남 입국 횟수 (1회 또는 복수)와 입국 기간 (시작일 ~ 종료일)을 명시합니다.'
          },
          {
            vi: 'Mục (2): Ghi một trong hai nơi nhận visa. Chọn một phương án và bỏ trống phương án còn lại.',
            ko: '(2)번 항목: 비자 받을 두 곳 중 한 곳에 표시하십시오. 선택 사항 중 하나를 선택하고 나머지는 비워 둡니다.'
          },
          {
            vi: 'Mục (3): có thể điền hoặc không, tùy doanh nghiệp.',
            ko: '(3)번 항목: 기업에 따라 기입하거나 공란으로 둘 수 있습니다.'
          },
          {
            vi: 'Phần ký và đóng dấu: theo quy định của doanh nghiệp.',
            ko: '서명 및 날인란: 기업의 규정에 따릅니다.'
          }
        ]
      }
    ]
  },
  {
    id: '3',
    title: 'Bài 3: 공항 안내 (Hướng dẫn sân bay)',
    type: 'Phiên dịch',
    parts: [
      {
        id: '3-1',
        title: 'Phiên dịch 1: Báo mất hành lý',
        isInterpretation: true,
        note: '~ 산하: trực thuộc | ~에 속하는: thuộc về | ~의: của',
        items: [
          {
            vi: 'Chào chị. Tôi đã chờ rất lâu mà vẫn chưa thấy hành lý của mình.',
            ko: '안녕하세요. 오랫동안 기다렸는데 제 짐을 못 찾고 있어요.'
          },
          {
            vi: 'Vâng, anh đã tìm kỹ ở bên cạnh băng chuyền chưa ạ? Có thể ai đó đã nhấc nó xuống khỏi băng chuyền.',
            ko: '네, 컨베이어 벨트 옆을 찾아보셨나요? 다른 사람이 컨베이어 벨트에서 손님 짐을 내렸을 수 있어요.'
          },
          {
            vi: 'Tôi đã tìm kỹ rồi. Hiện mọi người đã lấy hết hành lý, và trên băng chuyền không còn kiện hành lý nào.',
            ko: '주의 깊게 찾아봤어요. 현재 모든 사람들이 짐을 찾아 갔고, 컨베이어에는 더 이상 짐이 없습니다.'
          },
          {
            vi: 'Vậy, anh chờ một chút. Tôi sẽ thông báo ngay tới các nhân viên phụ trách để tìm hành lý cho anh.',
            ko: '그럼, 잠시만 기다려 주세요. 수하물을 찾을 수 있도록 담당 직원에게 이야기하겠습니다.'
          },
          {
            vi: 'Tôi có cần kê khai cụ thể hàng hóa trong đó không ạ?',
            ko: '그 안에 있는 물품을 자세히 적어야 할까요?'
          },
          {
            vi: 'Trước hết, anh mô tả sơ qua giúp tôi về hành lý của mình được không ạ?',
            ko: '먼저 / 우선, 손님의 수하물에 대해 간략하게 설명해 주시겠어요?'
          },
          {
            vi: 'Đó là chiếc vali màu xanh đậm. Tôi đã ghi đầy đủ họ tên, số điện thoại và địa chỉ của tôi ở Việt Nam.',
            ko: '짙은 파란색 여행가방입니다. 제 이름, 전화번호와 베트남 주소를 모두 적었습니다.'
          },
          {
            vi: 'Vâng, trong trường hợp không tìm được hành lý ngay, tôi sẽ hỗ trợ anh khai báo hành lý thất lạc ạ.',
            ko: '네, 짐을 바로 못 찾을 경우, 수하물 분실 신고를 도와 드리겠습니다.'
          },
          {
            vi: 'Cảm ơn chị. Nhưng nếu không tìm thấy thì tôi có được đền bù hay không?',
            ko: '감사합니다. 근데 짐을 못 찾으면 제가 보상을 받을 수 있을까요?'
          },
          {
            vi: 'Dạ có ạ. Anh sẽ được đền bù theo quy định. Anh đừng quá lo lắng.',
            ko: '네, 가능합니다. 규정에 따라 보상을 받으실 수 있습니다. 너무 걱정하지 마세요.'
          },
          {
            vi: 'Vâng, cảm ơn sự hỗ trợ rất nhiệt tình của chị ạ.',
            ko: '네, 최선을 다해 도와 주셔서 감사합니다.'
          },
          {
            vi: 'Không có gì ạ. Chúc anh may mắn.',
            ko: '아닙니다. 행운을 빕니다.'
          }
        ]
      },
      {
        id: '3-2',
        title: 'Phiên dịch 2: Đăng ký cổng kiểm soát tự động',
        isInterpretation: true,
        note: '자동 출입국 게이트: cổng kiểm soát xuất nhập cảnh tự động',
        items: [
          {
            vi: 'Xin lỗi, chị cho tôi hỏi. Tôi là người nước ngoài thì có được làm thủ tục qua cổng kiểm soát tự động không ạ?',
            ko: '실례합니다. 말씀 좀 묻겠습니다. 저는 외국인인데 자동 출입국 게이트를 통해 수속할 수 있을까요?'
          },
          {
            vi: 'Dạ được ạ. Anh đã đăng ký ở Cục Quản lý xuất nhập cảnh thuộc Bộ Công an của Việt Nam chưa ạ?',
            ko: '네, 가능합니다. 베트남 공안부의 출입국 관리소에 등록하셨습니까?'
          },
          {
            vi: 'Tôi chưa. Vậy là lần này không được rồi. Tôi thấy nếu làm thủ tục ở cổng kiểm soát tự động thì sẽ rất nhanh.',
            ko: '아직 안 했어요. 이번에는 안 되겠네요. 저는 자동 출입국 게이트에서 수속하면 빠를 거라고 생각합니다.'
          },
          {
            vi: 'Vâng, sân bay chúng tôi mới triển khai dịch vụ này.',
            ko: '네, 저희 공항에서 이 서비스를 시행한 지 얼마 안 됐습니다 / 새롭게 시행하고 있습니다.'
          },
          {
            vi: 'Khi đi đăng ký thì tôi phải chuẩn bị những giấy tờ gì ạ?',
            ko: '등록할 때 어떤 서류를 준비해야 합니까?'
          },
          {
            vi: 'Anh cần có hộ chiếu, 01 ảnh chân dung và xuất trình thẻ thường trú hoặc tạm trú tại Việt Nam.',
            ko: '여권, 증명 사진 한 장와 베트남 임시 거주증 또는 거주증을 제출해야 합니다.'
          },
          {
            vi: 'Tôi có thể nhờ nhân viên người Việt Nam của mình đi làm thay được không ạ?',
            ko: '제가 베트남 직원에게 수속을 대신 부탁해도 됩니까?'
          },
          {
            vi: 'Không thưa anh. Vì anh còn phải lăn vân tay và ký tên vào tờ khai.',
            ko: '안 됩니다. 신청서에 서명하고 지문을 찍어야 하기 때문입니다.'
          },
          {
            vi: 'Tôi có thể khai trước và đặt lịch hẹn không ạ?',
            ko: '제가 사전에 신청서를 미리 적고 약속을 잡고 예약할 수 있습니까?'
          },
          {
            vi: 'Dạ có. Anh vào cổng thông tin điện tử của Bộ Công an, vào chuyên mục "Dịch vụ công" rồi làm theo hướng dẫn nhé.',
            ko: '네, 가능합니다. 공안부의 포털 센터에 들어가서 공공 서비스 항목을 찾으신 후 지침에 따라 하시면 됩니다.'
          },
          {
            vi: 'Cảm ơn chị rất nhiều vì đã hướng dẫn tôi vô cùng chi tiết.',
            ko: '자세하게 안내해 주셔서 감사합니다.'
          },
          {
            vi: 'Không có gì ạ. Chúc anh bình an và thuận lợi.',
            ko: '아닙니다. 평안과 번영을 기원합니다.'
          }
        ]
      }
    ]
  },
  {
    id: '4',
    title: 'Bài 4: 관광 (Du lịch)',
    type: 'Biên dịch',
    parts: [
      {
        id: '4-1',
        title: 'Bài dịch 1: Xe buýt du lịch 2 tầng ở Hà Nội',
        isInterpretation: false,
        items: [
          {
            vi: 'Xe buýt du lịch 2 tầng ở Hà Nội bắt đầu được vận hành từ năm 2018.',
            ko: '하노이 2층 관광 버스는 2018년부터 운행을 시작하였다.'
          },
          {
            vi: 'Thông qua loại hình xe buýt du lịch này, du khách có thể được ngắm nhìn toàn cảnh thủ đô từ trên tầng 2 của xe buýt và được ghé thăm nhiều danh thắng, di tích lịch sử nổi tiếng của Hà Nội.',
            ko: '이러한 유형의 관광 버스를 통해 관광객은 버스 2층에서 수도 전망을 감상할 수 있고 하노이 역사 유적지와 명소를 방문할 수 있다.'
          },
          {
            vi: 'Những địa danh có thể thăm quan bằng xe buýt gồm có Bảo tàng lịch sử, Hoàng thành Thăng Long, Lăng Chủ tịch Hồ Chí Minh, Văn Miếu Quốc Tử Giám, nhà tù Hỏa Lò, Nhà hát Lớn ...',
            ko: '버스를 타고 방문할 수 있는 유적은 역사 박물관, 탕롱 황성, 호찌민 주석 영묘, 문묘 국자감, 호아로 수용소, 오페라 하우스 등이 포함되어 있다.'
          },
          {
            vi: 'Xe buýt du lịch 2 tầng được trang bị nhiều tiện ích đa dạng. Thuyết minh tự động đa ngôn ngữ gồm: Anh, Pháp, Nga, Trung Quốc, Nhật, Hàn... nên rất thuận lợi cho du khách người nước ngoài.',
            ko: '하노이 2층 관광버스에는 다양한 장비와 편의시설이 있다. 먼저 영어, 프랑스어, 러시아어, 중국어, 일본어, 한국어를 포함한 자동 안내가 있어 외국인 여행객이 매우 편리하게 이용할 수 있다.'
          },
          {
            vi: 'Trước mỗi điểm đến, hệ thống âm thanh sẽ thuyết minh, giới thiệu về điểm du lịch đó để hành khách có thêm thông tin.',
            ko: '이 음성 설명 기능을 통해 여행객은 목적지에 도착하기 전에 여행지에 대한 많은 정보를 얻을 수 있다.'
          },
          {
            vi: 'Khách đi xe buýt du lịch 2 tầng sẽ được sử dụng wifi miễn phí, được tặng nước uống.... Xe không có mái che ở tầng 2. Nếu muốn được ngồi trên tầng 2 ngắm cảnh thành phố vào mùa hè thì bạn nên đi lúc sáng sớm hoặc chiều muộn.',
            ko: '여행객들은 또한 무료로 와이파이를 이용할 수 있으며 생수도 무료로 제공된다. 버스 2층은 차양이 없기 때문에, 여름에 버스 2층에서 앉아서 도시의 풍경을 감상하고 싶다면 이른 아침이나 늦은 오후에 타는 것이 좋다.'
          },
          {
            vi: 'Xe xuất phát và kết thúc tại khu vực quanh hồ Hoàn Kiếm và cứ 30 phút lại có một chuyến. Du khách có thể bắt đầu hành trình vào bất cứ thời gian nào từ 9h sáng đến 17h chiều.',
            ko: '버스의 출발지와 종착지는 모두 호안끼엠 호수 근처에 있으며 30분 간격으로 운행된다. 관광객들은 오전 9시부터 오후 5시까지 언제든지 여정을 시작할 수 있다.'
          },
          {
            vi: 'Giá xe buýt được chia thành 4 loại tất cả. Tùy theo thời gian sử dụng mà giá sẽ khác nhau.',
            ko: '버스표는 총 4가지로 구분되는데 이용 시간에 따라 버스표가 달라질 수 있다.'
          },
          {
            vi: 'Trong trường hợp mua vé loại 24 giờ hoặc 48 giờ thì được đi miễn phí xe buýt sân bay và xe buýt Night tour. Có thể đặt vé online hoặc mua tại quầy vé ở gần hồ Hoàn Kiếm rất dễ dàng và tiện lợi.',
            ko: '24시간 또는 48시간 버스표를 구매할 경우 공항 버스와 나이트 투어/야간 관광 버스를 무료로 이용할 수 있다. 버스표는 온라인으로도 예매할 수 있고, 호안끼엠 근처 있는 매표소에서도 쉽고 편리하게 구매할 수도 있다.'
          }
        ]
      },
      {
        id: '4-2',
        title: 'Bài dịch 2: Hướng dẫn tham quan Bảo tàng Dân tộc học',
        isInterpretation: false,
        note: '영업시간: giờ kinh doanh | 근무 시간: giờ làm việc | 관람 시간: giờ tham quan',
        items: [
          { vi: 'Hướng dẫn thăm quan Bảo tàng Dân tộc học', ko: '민족학 박물관 안내' },
          { vi: 'Địa điểm: Số 1, đường Nguyễn Văn Huyên, quận Cầu Giấy, Hà Nội', ko: '위치: 1, 응우옌 반 후옌 길, 꺼우 저이 군, 하노이' },
          { vi: 'Mở cửa: 8h30 ~ 17h30 / Thứ năm, thứ bảy và chủ nhật hàng tuần', ko: '관람 시간: 08:30 ~ 17:30 매주 목요일, 토요일, 일요일' },
          { vi: 'Giá vé: 40.000 đồng/người/lượt', ko: '입장표 / 입장권: 40.000 동 / 1인 / 1회' },
          {
            vi: 'Giảm giá: Sinh viên: 20.000 đồng/người/lượt; Học sinh: 10.000 đồng/người/lượt; Người cao tuổi, người khuyết tật: giảm 50%; Người dân tộc thiểu số: 50%',
            ko: '할인: 대학(원)생: 20,000동 / 1인 / 1회; 학생: 10,000동 / 1인 / 1회; 고령자, 장애인: 50% 할인; 소수 민족: 50% 할인'
          },
          {
            vi: 'Miễn phí: Trẻ em dưới 6 tuổi; Người khuyết tật nặng đặc biệt; Người có thẻ nhà báo',
            ko: '무료: 6세 미만; 특별 중증 장애를 가진 사람; 언론인 카드 소유자 / 소지자'
          },
          {
            vi: 'Phí thuyết minh: Trong nhà tiếng Việt: 50.000đ; Ngoài trời tiếng Việt: 50.000đ; Toàn bộ Bảo tàng tiếng Việt: 100.000đ; Trong nhà tiếng Anh/Pháp: 100.000đ',
            ko: '해설료: 베트남어 실내 해설: 50,000동; 베트남어 실외 해설: 50,000동; 베트남어 박물관 전체 해설: 100,000동; 영어/프랑스어 실내 해설: 100,000동'
          },
          { vi: 'Không mang theo các chất cấm nguy hiểm.', ko: '위험한 금지 물품을 휴대하지 마십시오.' },
          { vi: 'Để hành lý tư trang đúng nơi quy định.', ko: '정해진 장소에 개인 물건을 보관하십시오.' },
          { vi: 'Giữ vệ sinh chung, bỏ rác đúng nơi quy định.', ko: '공공위생을 지키고 정해진 곳에 쓰레기를 버리십시오.' },
          { vi: 'Không mang đồ ăn, thức uống vào bảo tàng.', ko: '박물관 안에 음식이나 음료는 반입하지 마십시오.' },
          { vi: 'Không hút thuốc lá.', ko: '담배를 피우지 마십시오. / 금연입니다.' },
          { vi: 'Không cầm, sờ, ngồi lên hiện vật, di chuyển hiện vật.', ko: '전시품을 잡거나 만지거나 전시품 위에 앉거나 전시품을 이동하는 것은 금지합니다.' },
          { vi: 'Không mang súc vật vào bảo tàng.', ko: '동물을 데려오지 마십시오.' }
        ]
      }
    ]
  },
  {
    id: '5',
    title: 'Bài 5: 관광 안내 (Hướng dẫn du lịch)',
    type: 'Phiên dịch',
    parts: [
      {
        id: '5-1',
        title: 'Phiên dịch 1: Tham quan Dinh Độc lập',
        isInterpretation: true,
        items: [
          {
            vi: 'Chào mừng anh đến thăm quan Dinh Độc lập. Trước tiên, tôi xin được giới thiệu đây là di tích lịch sử quốc gia đặc biệt của Việt Nam đấy ạ.',
            ko: '독립궁에 오신 것을 환영합니다. 우선, 베트남의 특별한 역사 유적지를 소개하겠습니다.'
          },
          {
            vi: 'Vâng. Dinh Độc lập được xây dựng từ khi nào hả chị?',
            ko: '네, 독립궁은 언제 지어졌나요?'
          },
          {
            vi: 'Dinh thự được bắt đầu xây dựng từ năm 1868 và hoàn tất vào năm 1871. Lúc đầu có tên là Dinh Norodom.',
            ko: '이 궁은 1868년에 짓기 시작하고(건설을 시작해서) 1871년에 완성/완공되었습니다. 원래 이름은 노로돔궁전이었습니다.'
          },
          {
            vi: 'Ồ, tên dinh thự bằng tiếng Pháp à chị?',
            ko: '와, 이 궁 이름이 프랑스어였나요?'
          },
          {
            vi: 'Đúng thế ạ. Vì chính quyền Pháp đã thiết kế và xây dựng. Nó vừa là nơi ở vừa là nơi làm việc của toàn quyền Đông Dương cho tới năm 1945.',
            ko: '그렇습니다. 프랑스 정부가 설계하고 건설했기 때문입니다. 이곳은 1945년까지 인도차이나 총독 거주지이면서 근무지였습니다.'
          },
          {
            vi: 'Thì ra là vậy. Thế nó được đổi tên thành Dinh Độc lập từ khi nào ạ?',
            ko: '그렇군요. 그렇다면 독립궁은 언제 이름이 바뀌었나요?'
          },
          {
            vi: 'Từ năm 1954, khi đại diện chính phủ Pháp bàn giao Dinh Norodom lại cho đại diện chính quyền Sài Gòn là Thủ tướng Ngô Đình Diệm.',
            ko: '1954년 프랑스 정부 대표가 노로돔궁을 사이공 정부 대표인 NDD(응오 딘 지엠) 총리에게 넘겼을 때입니다.'
          },
          {
            vi: 'Vậy thiết kế ban đầu có giống như bây giờ không ạ?',
            ko: '그럼 원래 디자인이 지금과 같았나요?'
          },
          {
            vi: 'Khác chứ ạ. Dinh Norodom bị ném bom nên Ngô Đình Diệm đã cho xây dựng mới hoàn toàn ạ.',
            ko: '다릅니다. 노로돔궁은 폭격을 당했기 때문에 NDD는 완전히 새로운 궁을 건설해야 했습니다.'
          },
          {
            vi: 'Ngô Đình Diệm là người thiết kế Dinh Độc lập à?',
            ko: 'NDD이 독립궁의 설계자인가요?'
          },
          {
            vi: 'Không ạ. Dinh Độc lập hiện nay là do kiến trúc sư Ngô Viết Thụ thiết kế. Nó được khởi công xây dựng năm 1962 và khánh thành vào năm 1966.',
            ko: '아닙니다. 현재의 독립궁은 건축가 NVT(응오 비엣 투)가 설계했습니다. 이 궁은 1962년에 건설을 시작해서 1966년에 완공되었습니다.'
          },
          {
            vi: 'Vâng, xin cảm ơn sự giới thiệu thú vị của chị ạ.',
            ko: '네, 흥미롭게 설명해 주셔서 감사합니다.'
          }
        ]
      },
      {
        id: '5-2',
        title: 'Phiên dịch 2: Mua đồ lưu niệm',
        isInterpretation: true,
        items: [
          {
            vi: 'Chào anh. Anh cần gì ạ?',
            ko: '안녕하세요. 뭐가 필요하세요?'
          },
          {
            vi: 'Chào chị. Tôi muốn mua đồ lưu niệm tặng bạn bè của mình nhân dịp sang Việt Nam công tác.',
            ko: '안녕하세요, 베트남에 출장 온 김에 제 친구에게 줄 기념품을 사고 싶어요.'
          },
          {
            vi: 'Dạ. Cửa hàng chúng tôi có bán đa dạng các mặt hàng truyền thống. Anh có yêu cầu gì đặc biệt không ạ?',
            ko: '네, 저희 가게에서는 다양한 전통 상품/기념품을 판매하고 있습니다. 특별한 요청이 있나요? / 특별히 찾는 게 있으신가요?'
          },
          {
            vi: 'Tôi định mua đồ nhỏ gọn và có thể dùng được chứ không phải đồ trưng bày.',
            ko: '저는 장식품 말고 작고 실용적인 상품을 구매하려고 해요.'
          },
          {
            vi: 'Tôi thấy khách hàng Hàn Quốc thường mua đồ thủ công mỹ nghệ, khăn lụa, ví thổ cẩm...',
            ko: '한국 고객들은 주로 수공예품, 실크 스카프, 전통 공예 지갑을 삽니다.'
          },
          {
            vi: 'Thế chị cho tôi xem khăn lụa và cốc gốm sứ nhé.',
            ko: '그럼 실크 스카프와 도자기 컵을 보여 주세요.'
          },
          {
            vi: 'Đây ạ. Lụa tơ tằm của Việt Nam rất nổi tiếng đấy ạ. Giá cả cũng hợp lý, anh có thể mua vài chiếc tặng cho mẹ, chị em gái, bạn gái hay đồng nghiệp nữ.',
            ko: '여기 있습니다. 베트남 실크는 정말 유명합니다. 가격 또한 합리적이어서 몇 개 사서 어머니, 누나, 여동생, 여자 친구 또는 여자 동료에게 선물하면 좋겠습니다.'
          },
          {
            vi: 'Khăn quàng cổ lụa tơ tằm đẹp thật ạ. Chị chọn giúp tôi 5 chiếc nhé.',
            ko: '실크 스카프가 정말 아름답네요. 5개 골라 주세요.'
          },
          {
            vi: 'Vâng, vậy anh có lấy cốc gốm sứ nữa không ạ? Cốc gốm sứ có nhiều kiểu dáng và họa tiết khác nhau.',
            ko: '네, 도자기 컵도 구매하시겠어요? 도자기 컵은 모양과 무늬가 다양합니다.'
          },
          {
            vi: 'Cho tôi xem loại cốc dùng để uống trà, có tay cầm. Tôi thích màu sắc và hoa văn nhã nhặn.',
            ko: '손잡이가 있고 차를 마실 수 있는 컵을 보여 주세요. 우아한 색과 무늬를 좋아해요.'
          },
          {
            vi: 'Vậy anh có thể xem loại màu xanh nhạt hoặc màu trắng này. Họa tiết được vẽ tay nên rất độc đáo ạ.',
            ko: '그럼 이 연한 녹색과 하얀색을 보여 드릴게요. 무늬를 손으로 그려서 아주 독특하기도 해요.'
          },
          {
            vi: 'Nếu vậy thì tôi lấy 3 chiếc màu xanh nhạt với các họa tiết khác nhau nhé.',
            ko: '그러면 무늬가 다른 연한 녹색으로 3개 살게요/ 구매할게요.'
          }
        ]
      },
      {
        id: '5-3',
        title: 'Bài dịch 3: Quảng cáo City Tour TP.HCM',
        isInterpretation: false,
        items: [
          { vi: 'Quảng cáo xe buýt City tour Thành phố Hồ Chí Minh', ko: '① 호찌민 시티투어 버스 광고' },
          { vi: 'Giờ khởi hành: Xe buýt khởi hành liên tục 30 phút/chuyến từ 09h00 - 21h00', ko: '② 출발 시간: 버스는 09:00 ~ 21:00 사이에 30분 간격으로 출발합니다.' },
          { vi: 'Lộ trình: 60 phút/vòng. Đi qua các địa điểm nổi tiếng của thành phố như Nhà thờ Đức Bà, chợ Bến Thành, Dinh Độc lập, phố đi bộ Nguyễn Huệ...', ko: '③ 코스: 왕복 60분. 득 바 성당, 벤 타잉 시장, 독립궁, 응우옌 후에 도보 거리 등 도시의 명소를 따라 이동합니다.' },
          { vi: 'Điểm đón: 9h00 - 16h00: Bưu điện thành phố / 16h00 - 21h00: Số 92-96 Đường Nguyễn Huệ', ko: '④ 승차 장소: 9:00 ~ 16:00 시내(중앙) 우체국 / 16:00 ~ 21:00 응우옌 후에 도보 거리 92-96(호)' },
          { vi: 'Giá vé: 149.000 VNĐ/vé', ko: '⑤ 탑승권 가격: 149.000 VND/탑승권' },
          { vi: 'Được đi xe buýt 2 tầng, được sử dụng wifi miễn phí', ko: '2층 버스 탑승, 와이파이는 무료로 사용할 수 있습니다.' },
          { vi: 'Được nghe thuyết minh tự động bằng tiếng Anh, Pháp, Trung, Hàn, Nhật...', ko: '영어, 프랑스어, 중국어, 한국어, 일본어 등으로 자동 안내를 들을 수 있습니다.' },
          { vi: 'Trẻ em dưới 2 tuổi được miễn phí', ko: '2세 미만은 무료입니다.' },
          { vi: 'Trẻ em dưới 12 tuổi luôn phải đi cùng người lớn', ko: '12세 미만 아동은 반드시 성인과 동행해야 합니다.' },
          { vi: 'Vé đã mua không được hoàn hủy', ko: '구매한 탑승권은 환불이 불가능합니다.' }
        ]
      }
    ]
  },
  {
    id: '6',
    title: 'Bài 6: 옛날이야기 (Truyện cổ tích)',
    type: 'Biên dịch',
    parts: [
      {
        id: '6-1',
        title: 'Bài dịch 1: Sự tích Hồ Gươm (호그엄 전설)',
        isInterpretation: false,
        items: [
          {
            vi: 'Hồ Gươm nằm ở trung tâm của thủ đô Hà Nội.',
            ko: '호그엄은 하노이 수도의 중심에 있다.'
          },
          {
            vi: 'Hồ Gươm không chỉ nổi tiếng là địa điểm du lịch hấp dẫn mà còn mang ý nghĩa lịch sử và văn hóa.',
            ko: '호그엄은 매력적인 관광지로 유명할 뿐만 아니라 역사, 문화적 의미가 있다.'
          },
          {
            vi: 'Người Việt Nam không ai là không biết tới sự tích về Hồ Gươm.',
            ko: '베트남 사람이라면 호그엄 전설을 모르는 사람이 없다. (호그엄 전설을 모르는 베트남 사람이 없다.)'
          },
          {
            vi: 'Sự tích Hồ Gươm ca ngợi chiến thắng của cuộc khởi nghĩa Lam Sơn và giải thích nguồn gốc tên gọi của Hồ Gươm ngày nay.',
            ko: '호그엄 전설은 람선 봉기의 승리를 칭송하며 오늘날 호그엄이라는 이름의 유래를 설명하고 있다.'
          },
          {
            vi: 'Truyện kể rằng vào thời giặc Minh xâm lược Việt Nam, đời sống của nhân dân vô cùng khó khăn, vất vả.',
            ko: '이 전설에서는 명나라가 베트남을 침략했을 때 백성의 삶은 매우 힘들고 어려웠다고 한다.'
          },
          {
            vi: 'Nhiều cuộc khởi nghĩa đã nổ ra nhằm chống lại kẻ thù, trong đó có khởi nghĩa Lam Sơn.',
            ko: '그래서 적에 대항하기 위해 많은 봉기가 일어나는데 그중에 람선 봉기가 있었다.'
          },
          {
            vi: 'Người đứng đầu cuộc khởi nghĩa này là Lê Lợi.',
            ko: '이 봉기의 지도자는 레러이였다.'
          },
          {
            vi: 'Nhờ nhận được gươm thần mà ông đã lãnh đạo khởi nghĩa Lam Sơn đánh thắng quân Minh.',
            ko: '신검을 받은 덕분에 람선 봉기를 지도하여 명나라 군을 물리쳤다.'
          },
          {
            vi: 'Sau khi giành được thắng lợi, Lê Lợi lên làm vua để trị vì và thống nhất đất nước.',
            ko: '승리를 거둔 후에 레러이는 나라를 다스리고 통일시키기 위해 왕이 되었다.'
          },
          {
            vi: 'Một hôm, vua Lê Lợi đang ngồi trên thuyền ngắm cảnh hồ Tả Vọng trước kinh thành thì thấy rùa vàng hiện lên.',
            ko: '어느 날, 레러이 왕이 배 위에 앉아 성채(궁전) 앞 따봉 호수 풍경을 구경하고 있을 때 황금 거북이가 나타났다.'
          },
          {
            vi: 'Rùa cất tiếng nói yêu cầu nhà vua trả lại gươm thần do Đức Long Quân đã cho mượn để đánh giặc.',
            ko: '거북이는 왕에게 득롱꾸언 왕이 적을 물리치기 위해 빌려준 신검을 돌려달라고 이야기했다.'
          },
          {
            vi: 'Lê Lợi nghe xong bèn tháo thanh gươm đeo bên người ra, hai tay dâng trả lại.',
            ko: '레러이는 그 말을 듣고 몸에 찬 검을 빼서 두 손으로 돌려주었다.'
          },
          {
            vi: 'Thanh gươm bay ra khỏi tay nhà vua, sang miệng rùa vàng.',
            ko: '검은 왕의 손을 떠나 황금 거북이 입으로 날아갔다.'
          },
          {
            vi: 'Rùa vàng ngậm lấy, lặn xuống hồ biến mất.',
            ko: '황금 거북이는 그것을 물고 호수 속으로 사라졌다.'
          },
          {
            vi: 'Từ đó hồ Tả Vọng có tên là Hồ Gươm, hay còn gọi là hồ Hoàn Kiếm.',
            ko: '그때부터 따봉 호수는 호안 끼엠 호수라고도 부르는 호그엄 호수라는 이름을 갖게 되었다.'
          }
        ]
      },
      {
        id: '6-2',
        title: 'Bài dịch 2: Truyện Cây khế',
        isInterpretation: false,
        items: [
          {
            vi: 'Ngày xưa, trong một gia đình nọ có hai anh em.',
            ko: '옛날 어느 집에 형제가 있었습니다.'
          },
          {
            vi: 'Người anh thì tham lam còn người em thì hiền lành.',
            ko: '형은 욕심이 많고 동생은 착했습니다.'
          },
          {
            vi: 'Sau khi cha mẹ qua đời, người anh chiếm hết gia sản, chỉ cho người em một túp lều và một cây khế.',
            ko: '부모님이 돌아가신 후에 형은 모든 가산을 차지했고 동생에게는 단지 오두막과 케나무만을 주었습니다.'
          },
          {
            vi: 'Người em chăm chỉ chăm sóc cây khế.',
            ko: '동생은 케나무를 정성껏 돌봤습니다.'
          },
          {
            vi: 'Cây khế ra quả nhiều nên chim đến ăn.',
            ko: '케나무가 열매를 많이 맺어서 새들이 그 열매를 먹으러 왔습니다.'
          },
          {
            vi: 'Người em thấy thế liền than thở với chim và được chim hứa sẽ trả ơn.',
            ko: '이를 본 동생은 새에게 한탄했고 새가 은혜 갚겠다고 약속했습니다.'
          },
          {
            vi: 'Chim đưa người em ra đảo lấy vàng.',
            ko: '새는 동생을 섬으로 데려가서 금을 얻을 수 있게 했습니다.'
          },
          {
            vi: 'Nhờ đó người em trở nên giàu có.',
            ko: '그 덕분에 동생은 부자가 되었습니다.'
          },
          {
            vi: 'Người anh thấy vậy, bèn đổi gia sản của mình lấy cây khế của người em.',
            ko: '이를 본 형은 자기 가산을 동생의 케나무와 바꿨습니다.'
          },
          {
            vi: 'Người anh cũng bắt chước người em, than thở với chim để chim chở ra đảo lấy vàng.',
            ko: '그리고 형도 동생 흉내를 내며 금을 얻을 수 있게 새에게 섬에 데려가 달라고 한탄했습니다.'
          },
          {
            vi: 'Nhưng vì tham lam, người anh đã may túi to gấp 4 lần lời chim dặn rồi bỏ vàng vào đó.',
            ko: '하지만 욕심 때문에 형은 새가 말한 것보다 4배나 큰 주머니를 만들어서 거기에 금을 넣었습니다.'
          },
          {
            vi: 'Không chỉ có thế, anh ta còn bỏ thêm vàng vào túi áo của mình khiến chim không chở nổi vì quá nặng.',
            ko: '뿐만 아니라 자기 옷 주머니에도 금을 넣어서 너무 무거워서 새가 운반할 수 없게 만들었습니다.'
          },
          {
            vi: 'Kết cục chim đã đánh rơi anh ta xuống biển.',
            ko: '결국, 새는 형을 바다에 빠뜨리고 말았습니다.'
          }
        ]
      }
    ]
  },
  {
    id: '7',
    title: 'Bài 7: 병원과 약국 (Bệnh viện & Nhà thuốc)',
    type: 'Phiên dịch',
    parts: [
      {
        id: '7-1',
        title: 'Phiên dịch 1: Khám sức khỏe làm giấy phép lao động',
        isInterpretation: true,
        items: [
          {
            vi: 'Chào bác sĩ. Tôi đến khám sức khỏe để làm giấy phép lao động ạ.',
            ko: '안녕하세요. 저는 근로 허가증을 만들기 위해 건강 검진을 받으러 왔습니다.'
          },
          {
            vi: 'Vâng, tôi sẽ khám cho anh. Y tá đã đo chiều cao và cân nặng cho anh chưa?',
            ko: '네, 검사하겠습니다. 간호사가 키와 몸무게를 쟀나요?'
          },
          {
            vi: 'Tôi đã đo rồi, đây là phiếu ghi số đo của tôi. Tôi cũng đã được đo huyết áp.',
            ko: '이미 쟀습니다. 이건 제 측정 시트입니다. 혈압도 쟀습니다.'
          },
          {
            vi: 'Vâng, tôi thấy rồi. Huyết áp ổn định. Chỉ số BMI cũng tốt. Anh sẽ cần làm thêm một vài xét nghiệm nữa. Tôi sẽ ghi phiếu yêu cầu xét nghiệm cho anh.',
            ko: '네, 봤습니다. 혈압이 안정적이고 BMI 지수도 좋네요. 몇 가지 검사가 더 필요합니다. 제가 검사 요청서를 적어 드릴게요.'
          },
          {
            vi: 'Tôi có cần phải chụp X-quang không ạ?',
            ko: '엑스레이를 찍어야 하나요?'
          },
          {
            vi: 'Có chứ. Anh cần phải xét nghiệm máu, xét nghiệm nước tiểu và chụp X-quang.',
            ko: '네, 혈액 검사, 소변 검사를 해야 하고 엑스레이를 찍어야 합니다.'
          },
          {
            vi: 'Tôi còn cần phải khám thêm gì nữa không ạ?',
            ko: '검사해야 할 게 더 있나요?'
          },
          {
            vi: 'Để tiết kiệm thời gian, anh hãy nộp phiếu xét nghiệm máu và nước tiểu và chụp X-quang trước. Trong lúc chờ kết quả, tôi sẽ khám nội tổng quát cho anh.',
            ko: '시간을 아끼기 위해 먼저 혈액과 소변 검사 요청서를 제출하고 엑스레이를 찍으세요. 결과를 기다리는 동안 일반 내과 검사를 하겠습니다.'
          },
          {
            vi: 'Vâng. Tổng thời gian khám bệnh khoảng bao lâu ạ?',
            ko: '네, 총 검사 시간이 얼마나 걸리나요?'
          },
          {
            vi: 'Sẽ cần khoảng 3 tiếng để khám tất cả các hạng mục. Anh cần hỏi thêm gì nữa không?',
            ko: '모든 항목을 검사하려면 3시간쯤 걸립니다. 더 물어볼 게 있으세요?'
          },
          {
            vi: 'Dạ không. Vậy tôi sẽ cầm phiếu yêu cầu sang phòng xét nghiệm trước ạ.',
            ko: '아닙니다. 그럼 먼저 검사 요청서를 가지고 검사실로 가겠습니다.'
          },
          {
            vi: 'Vâng, Y tá sẽ dẫn anh đi. Sau khi xong, mời anh quay lại gặp tôi nhé!',
            ko: '네, 간호사가 안내해 드릴 겁니다. 끝나면 다시 저에게 와 주세요.'
          }
        ]
      },
      {
        id: '7-2',
        title: 'Phiên dịch 2: Mua thuốc theo đơn tại hiệu thuốc',
        isInterpretation: true,
        note: 'N + 대로 / A/V-(으)ㄴ/는 대로 | 되는 대로 ~ | 이 처방전이 필요한 약',
        items: [
          {
            vi: 'Xin chào, tôi cần mua thuốc theo đơn này.',
            ko: '안녕하세요, 이 처방전대로 약을 사려고 하는데요.'
          },
          {
            vi: 'Vâng, trong đơn này có 4 loại thuốc. Đều là thuốc về da liễu đúng không ạ?',
            ko: '네, 처방전에는 4가지 약이 있는데 모두 피부과 약이 맞지요?'
          },
          {
            vi: 'Vâng, đúng rồi. Tôi bị mẩn ngứa da mặt nên bác sĩ đã kê đơn như vậy.',
            ko: '네, 맞습니다. 얼굴에 두드러기가 나서 의사 선생님께서 처방해 주셨습니다.'
          },
          {
            vi: 'Bác sĩ đã kê thuốc uống đủ trong 5 ngày. Tôi sẽ lấy đúng số lượng và thành phần cho anh.',
            ko: '의사 선생님께서 5일 동안 복용할 양으로 처방하셨네요. 제가 정확한 수량과 성분을 확인해서 드리겠습니다.'
          },
          {
            vi: 'Cảm ơn chị. Tôi có thể mua thêm một số thuốc khác không?',
            ko: '감사합니다. 다른 약을 더 살 수 있나요?'
          },
          {
            vi: 'Nếu không phải là thuốc theo kê đơn thì anh có thể mua ạ.',
            ko: '처방전이 필요한 약이 아니라면 살 수 있습니다.'
          },
          {
            vi: 'Tôi muốn mua thêm thuốc đau đầu và thuốc hạ sốt.',
            ko: '두통약과 해열제를 사고 싶은데요.'
          },
          {
            vi: 'Vâng, anh có bị dị ứng không?',
            ko: '네, 혹시 알레르기가 있나요?'
          },
          {
            vi: 'Không ạ. Tôi không bị dị ứng. Ở Hàn Quốc tôi hay uống Tylenol. Cho tôi loại đó.',
            ko: '아니요. 저는 알레르기가 없습니다. 한국에서는 타이레놀을 자주 먹는데 그걸로 주세요.'
          },
          {
            vi: 'Vâng, đây là thuốc của anh. Tôi đã gửi kèm hướng dẫn cách uống rồi. Với thuốc đau đầu, anh phải uống sau ăn nhé.',
            ko: '네, 여기 있습니다. 약 복용 방법을 같이 드렸습니다. 두통약은 식사 후 복용하셔야 합니다.'
          },
          {
            vi: 'Vâng, cảm ơn chị. Cho tôi dùng thẻ visa để thanh toán ạ.',
            ko: '네, 감사합니다. 비자 카드로 계산해 주세요.'
          },
          {
            vi: 'Vâng, thanh toán đã xong. Cảm ơn anh. Chúc anh sức khỏe ạ.',
            ko: '예, 결제가 됐습니다. 감사합니다. 건강하시길 바랍니다.'
          }
        ]
      },
      {
        id: '7-3',
        title: 'Bài dịch 3: Gói khám sức khỏe định kỳ',
        isInterpretation: false,
        note: 'Phương thức thanh toán: bằng tiền mặt hoặc chuyển khoản',
        items: [
          {
            vi: 'Gói dịch vụ khám sức khỏe định kỳ. Quy trình khám cơ bản.',
            ko: '① 정기 건강검진 서비스 패키지 / 기본적인 검사 절차'
          },
          {
            vi: 'Bước 1: Đăng ký và nhận hồ sơ khám tại quầy lễ tân',
            ko: '② 1단계. 프런트에서 등록하고 건강검진 서류를 받음'
          },
          {
            vi: 'Bước 2: Khám lâm sàng: mắt, tai-mũi-họng, phụ khoa',
            ko: '③ 2단계. 임상 검사: 눈, 귀-코-목, 부인과'
          },
          {
            vi: 'Bước 3: Khám nội khoa: bác sĩ tìm hiểu tiền sử bệnh, đo chiều cao, cân nặng',
            ko: '④ 3단계. 내과 검진: 의사는 병력을 알아보고 키와 몸무게를 잼'
          },
          {
            vi: 'Bước 4: Xét nghiệm máu, nước tiểu',
            ko: '⑤ 4단계. 혈액, 소변 검사'
          },
          {
            vi: 'Bước 5: Siêu âm, điện tim, chụp X-quang, điện não đồ',
            ko: '⑥ 5단계. 초음파, 심전도, 엑스레이와 뇌전도'
          },
          {
            vi: 'Thời gian thực hiện dịch vụ: Gói cơ bản 2 tiếng / Gói nâng cao 3 tiếng / Gói cao cấp 3 tiếng',
            ko: '⑦ 검사 시간: 기본 패키지 2시간 / 고급 패키지 3시간 / 프리미엄 패키지 3시간'
          },
          {
            vi: 'Chi tiết gói khám: Gói cơ bản theo quy trình cơ bản / Gói nâng cao & cao cấp theo danh mục riêng',
            ko: '⑧ 진료 상세 내역: 기본 패키지는 기본 절차를 따름 / 고급 및 프리미엄 패키지는 별도의 목록을 따름'
          },
          {
            vi: 'Giá tiền: Gói cơ bản 1.000.000 VNĐ / Gói nâng cao 2.000.000 VNĐ / Gói cao cấp 3.000.000 VNĐ',
            ko: '가격: 기본 패키지 1,000,000 VND / 고급 패키지 2,000,000 VND / 프리미엄 패키지 3,000,000 VND'
          },
          {
            vi: 'Nhận kết quả: Gói cơ bản tại bệnh viện / Gói nâng cao & cao cấp tại địa chỉ yêu cầu',
            ko: '⑨ 결과 안내: 기본 패키지는 병원에서 / 고급 및 프리미엄 패키지는 요청한 주소로'
          }
        ]
      }
    ]
  },
  {
    id: '9',
    title: 'Bài 9: 베트남 드라마 (Phim truyền hình)',
    type: 'Biên dịch',
    parts: [
      {
        id: '9-1',
        title: 'Bài dịch 1: Sự hấp dẫn của phim truyền hình Việt Nam',
        isInterpretation: false,
        note: '선택지: đáp án lựa chọn | 영감: nguồn cảm hứng | 소재: chất liệu',
        items: [
          {
            vi: 'Phim truyền hình Việt Nam chưa thể so sánh với phim Hàn Quốc về quy mô cũng như mức độ đầu tư.',
            ko: '베트남 드라마는 투자 규모에서 한국 드라마와 아직 비교할 수 없다.'
          },
          {
            vi: 'Tuy vậy, nhờ khai thác các vấn đề mang bản sắc văn hóa Việt Nam và tập trung vào các đề tài được quan tâm trong xã hội nên phim vẫn có sức hút lớn.',
            ko: '그러나, 베트남 문화적 정체성과 관련된 문제를 활용/발굴하고 사회의 관심 주제에 초점을 맞춘 덕분에 드라마는 큰 매력이 있다.'
          },
          {
            vi: 'Đề tài phong phú, chất liệu gần gũi với đời sống, dàn diễn viên ngoại hình đẹp và diễn xuất tốt là những yếu tố hấp dẫn của phim truyền hình Việt Nam hiện nay.',
            ko: '풍부한 주제, 생활과 밀접한 소재, 아름다운 외모의 배우들, 그리고 훌륭한 연기는 현재 베트남 드라마의 매력적인 요소들이다.'
          },
          {
            vi: 'Đài truyền hình Trung ương rất quan tâm đến việc nắm bắt thị hiếu của khán giả.',
            ko: '방송국은 시청자의 취향을 파악하는 데 관심이 많이 있다.'
          },
          {
            vi: 'Cùng với đó, Đài truyền hình cũng đầu tư mở rộng các thể loại gồm tâm lý xã hội, hình sự, hài.',
            ko: '이와 함께, 방송국은 사회심리, 형사, 코미디 등 장르를 넓히는 데도 투자한다.'
          },
          {
            vi: 'Đài truyền hình còn dành những khung giờ vàng 20h, 21h hàng ngày trên các kênh vàng VTV1, VTV3 để chiếu phim Việt Nam.',
            ko: '방송국은 매일 20시, 21시 골든 아워에 VTV1, VTV3 골든 채널에서 베트남 드라마를 상영한다.'
          },
          {
            vi: 'Nhờ thế, phim truyền hình Việt Nam đã trở thành một lựa chọn hàng đầu của khán giả vào mỗi buổi tối ở nhà.',
            ko: '그 덕분에, 베트남 드라마는 매일 저녁 집에서 시청자의 1순위 선택지가 되었다.'
          },
          {
            vi: 'Hiện nay, dòng phim tình cảm dành cho giới trẻ và dòng phim gia đình đang là thế mạnh của phim truyền hình Việt Nam.',
            ko: '요즘 젊은이들을 위한 로맨스 시리즈와 가족 시리즈는 베트남의 강점이다.'
          },
          {
            vi: 'Đặc biệt, đề tài gia đình luôn là nguồn cảm hứng trong nhiều bộ phim.',
            ko: '특히, 가족이라는 주제는 많은 드라마에 영감을 준다.'
          },
          {
            vi: 'Có nhiều phim gia đình rất được khán giả yêu thích như "Sống chung với mẹ chồng", "Về nhà đi con", "Hướng dương ngược nắng".',
            ko: '"시어머니와 함께 살기", "집에 돌아와", "햇살을 등진 해바라기"와 같은 많은 가족 드라마가 시청자들에게 인기가 있다.'
          }
        ]
      },
      {
        id: '9-2',
        title: 'Bài dịch 2: <Về nhà với ba> (<아빠와 함께 집으로>)',
        isInterpretation: false,
        items: [
          {
            vi: 'Bộ phim truyền hình lấy chất liệu về cuộc sống gia đình với nhân vật chính gồm người cha và 4 cô con gái.',
            ko: '드라마는 아버지와 4명을 주인공으로 한 가정생활을 소재로 한다.'
          },
          {
            vi: 'Bộ phim đề cập đến các câu chuyện về tình yêu, cuộc sống của các nhân vật trong các mối quan hệ gia đình, công sở, đối nhân xử thế.',
            ko: '드라마는 가족 관계, 직장, 인간관계 등 인물의 삶과 사랑에 대한 이야기를 언급한다 / 다룬다.'
          },
          {
            vi: 'Hai người là bạn thân từ nhỏ.',
            ko: '두 사람은 어린 시절부터 친한 친구였다.'
          },
          {
            vi: 'Chàng trai vẫn luôn giấu kín tình cảm của mình dành cho cô bạn gái, nhưng hôm nay cậu quyết định bày tỏ.',
            ko: '평소 여자 친구에 대한 감정을 항상 숨기고 있던 남자는 오늘 고백하기로 했다.'
          },
          {
            vi: 'Tên của cô gái có nghĩa là "bình minh" nên cậu đã dùng hình ảnh ánh sáng khi mặt trời mọc để tỏ tình.',
            ko: '여자 이름이 "해돋이" 의미하므로 남자는 해가 뜰 때 빛을 표현하는 이미지를 사용하여 고백한다.'
          },
          {
            vi: 'Nữ: Cậu chụp ảnh gì đấy? Tớ xem với.',
            ko: '사진 찍었어? 나도 볼래.'
          },
          {
            vi: 'Nam: Đẹp không? Tớ thích khoảnh khắc đó. Bình minh là khoảnh khắc mang nhiều ý nghĩa tích cực.',
            ko: '예쁘지? 해돋이는 수많은 긍정적인 의미를 지닌 순간이거든.'
          },
          {
            vi: 'Nữ (cười): Đừng nói là cậu thích tớ đấy nhé?',
            ko: '웃으며 나 좋아한다고 말하지 마. 알았지?'
          },
          {
            vi: 'Nam: Ừ. Tớ muốn ở bên cạnh cậu trong những khoảnh khắc đó. Mỗi ngày đều cùng nhau đón tia nắng đầu tiên.',
            ko: '응. 그 순간에 네 곁에 있고 싶어. 매일 우리가 함께 첫 햇살을 맞이했으면 좋겠어.'
          },
          {
            vi: 'Nữ: Trời đất, sao chẳng giống cậu thường ngày gì cả.',
            ko: '세상에, 평소 네 모습과 너무 다르다.'
          },
          {
            vi: 'Nam: Cậu cũng biết còn gì. Tớ thích cậu.',
            ko: '너도 알잖아. 난 네가 좋아.'
          }
        ]
      }
    ]
  },
  {
    id: '10',
    title: 'Bài 10: 베트남 스타 인터뷰 (Phỏng vấn ngôi sao)',
    type: 'Phiên dịch',
    parts: [
      {
        id: '10-1',
        title: 'Phiên dịch 1: Phỏng vấn diễn viên Ly Ly',
        isInterpretation: true,
        items: [
          {
            vi: 'Xin chào chị, cảm ơn chị đã nhận lời phỏng vấn của đài chúng tôi. Mời chị giới thiệu mình với khán giả đài KBC ạ.',
            ko: '안녕하세요, 저희 인터뷰에 응해 주셔서 감사합니다. KBC 시청자들에게 자기 소개 좀 해 주세요.'
          },
          {
            vi: 'Vâng, tôi là Ly Ly, diễn viên đóng vai "Cô Ba" trong phim "Người Sài Gòn".',
            ko: '네, 저는 "사이공 사람"에서 "꼬바" 역을 맡은 리리입니다.'
          },
          {
            vi: '"Người Sài Gòn" là bộ phim Việt Nam duy nhất được giải tại Liên hoan phim lần này. Xin chúc mừng chị và đoàn phim!',
            ko: '"사이공 사람"은 이 영화제에서 수상한 유일한 베트남 영화입니다. 리리 씨와 제작진분들에게 축하를 전합니다.'
          },
          {
            vi: 'Chúng tôi thực sự rất vui mừng. Cảm ơn khán giả Hàn Quốc đã yêu thích bộ phim "Người Sài Gòn" của Việt Nam.',
            ko: '저도 아주 기뻐요. 베트남 영화 "사이공 사람"을 사랑해 주신 한국 관객분들께 감사드립니다.'
          },
          {
            vi: 'Có thể nói, bộ phim đã giúp người xem hiểu hơn về lịch sử chiếc áo dài Việt Nam. Điều đó có đúng không ạ?',
            ko: '관객들이 베트남 아오자이의 역사를 더 잘 이해하는 데 이 영화가 도움이 되었다고 말할 수 있습니다. 맞나요?'
          },
          {
            vi: 'Đúng vậy, bộ phim vừa cung cấp những thông tin về lịch sử, vừa giống như một show diễn thời trang. Điều đó làm nên sự hấp dẫn của phim.',
            ko: '맞아요. 본 영화는 역사 정보를 알려주는 영화이면서 패션쇼 같기도 해요. 그것이 영화의 매력을 더해 주었어요.'
          },
          {
            vi: 'Tôi rất thích những bộ áo dài chị đã mặc trong phim. Chị có thể nói thêm về những bộ áo dài đó không?',
            ko: '저는 리리 씨가 영화에서 입었던 아오자이가 정말 좋았습니다. 그 아오자이에 대해 더 말해 줄 수 있습니까?'
          },
          {
            vi: 'Đã có 3 nhà thiết kế cùng tham gia để tạo nên các mẫu áo dài đặc trưng của từng thời kì. Tổng số áo dài sử dụng trong phim lên tới 100 chiếc.',
            ko: '각 시대의 대표적인 아오자이 모델을 만들기 위해 3명의 디자이너가 참여했어요. 영화에서 사용된 아오자이는 총 100벌 정도 돼요.'
          },
          {
            vi: 'Thật là một con số ấn tượng! Chị có điều gì muốn nhắn nhủ với khán giả Hàn Quốc không?',
            ko: '엄청난 숫자네요! 한국 관객에게 하고 싶은 말이 있나요?'
          },
          {
            vi: 'Vâng, bộ phim dự kiến sẽ được công chiếu tại Hàn Quốc từ tháng sau. Do đó, tôi hi vọng sẽ có nhiều khán giả Hàn Quốc yêu thích bộ phim này.',
            ko: '네, 영화는 다음 달부터 한국에서 상영될 예정이에요. 그래서 저는 많은 한국 관객들이 이 영화를 사랑해 주시길 바랍니다.'
          },
          {
            vi: 'Chắc chắn là như vậy. Chúc chị sẽ trở thành diễn viên Việt Nam được yêu mến tại Hàn Quốc. Cảm ơn chị.',
            ko: '확실히 그렇게 될 겁니다. 한국에서 사랑받는 베트남 배우가 되시길 바랍니다. 감사합니다.'
          },
          {
            vi: 'Vâng, cảm ơn anh. Xin gửi lời chào của tôi đến với đông đảo khán giả Hàn Quốc. Tôi rất yêu mến đất nước Hàn Quốc.',
            ko: '네, 감사합니다. 많은 한국 관객들에게 인사를 전합니다. 저는 한국을 아주 사랑해요.'
          }
        ]
      },
      {
        id: '10-2',
        title: 'Phiên dịch 2: Phỏng vấn về TV Game Show',
        isInterpretation: true,
        note: '을/를 대표하여 / 해서 / 해: thay mặt cho...',
        items: [
          {
            vi: 'Xin thay mặt Đài truyền hình KBC, cảm ơn ông đã nhận lời phỏng vấn.',
            ko: 'KBC 방송을 대표해 인터뷰에 응해 주셔서 감사합니다.'
          },
          {
            vi: 'Chào anh! Tôi rất vinh dự được có mặt ở đây để chia sẻ về tình hình sản xuất các trò chơi truyền hình của Việt Nam.',
            ko: '안녕하세요! 베트남의 TV 게임 제작 상황에 대해 말씀드리기 위해 이 자리에 오게 된 것을 영광으로 생각합니다.'
          },
          {
            vi: 'Hiện nay tình hình sản xuất trò chơi truyền hình của Việt Nam như thế nào ạ?',
            ko: '현재 베트남의 TV 게임 제작 상황은 어떻습니까?'
          },
          {
            vi: 'Các chương trình này thu hút nhiều khán giả và có hiệu ứng tốt. Các công ty sản xuất đều đang tập trung phát triển thêm các chương trình mới.',
            ko: '이 프로그램은 많은 시청자를 끌어들이고 있고 좋은 효과를 내고 있습니다. 제작사들은 모두 새로운 프로그램 개발에 집중하고 있습니다.'
          },
          {
            vi: 'Các trò chơi truyền hình thường được sản xuất theo những chủ đề gì ạ?',
            ko: 'TV 게임은 주로 어떤 주제로 제작되나요?'
          },
          {
            vi: 'Chủ đề rất đa dạng hướng đến nhiều đối tượng. Có các chủ đề về thể thao, tìm hiểu kiến thức, văn hóa và âm nhạc.',
            ko: '주제는 아주 다양하고 많은 시청자를 대상으로 합니다. 스포츠, 지식 탐구, 문화 및 음악 등이 있습니다.'
          },
          {
            vi: 'Lý do khiến các chương trình trò chơi truyền hình được yêu thích là gì ạ?',
            ko: 'TV 게임이 인기 있는 이유는 무엇입니까?'
          },
          {
            vi: 'Vì nó không chỉ mang lại giải thưởng lớn cho người chơi mà còn cung cấp kiến thức, là nơi người chơi bộc lộ tài năng và có hiệu quả giải trí cao.',
            ko: '출연자에게 큰 상을 줄 뿐만 아니라 지식을 제공하고, 출연자가 자신의 재능을 발휘할 수 있고 예능 효과가 뛰어나기 때문입니다.'
          },
          {
            vi: 'Tôi biết rằng người Việt Nam rất yêu thích K-POP. Liệu có trò chơi truyền hình nào gắn với K-POP không ạ?',
            ko: '베트남 사람들이 K-POP을 많이 좋아하는 것으로 알고 있는데요. 혹시 K-POP과 관련된 TV 게임이 있나요?'
          },
          {
            vi: 'Các trò chơi truyền hình về chủ đề âm nhạc có rất nhiều. Cũng có một số chương trình liên quan đến K-POP rồi.',
            ko: '음악을 주제로 한 TV 게임이 많이 있습니다. 또한 K-POP 관련 프로그램도 있습니다.'
          },
          {
            vi: 'Xin ông chia sẻ về kế hoạch sản xuất sắp tới của công ty VKC được không?',
            ko: 'VKC의 향후 제작 계획에 대해 말씀해 주시겠습니까?'
          },
          {
            vi: 'Chúng tôi dự định phối hợp với KBC đồng sản xuất một chương trình mới về K-POP trong năm sau. Hi vọng quý vị khán giả sẽ ủng hộ. Xin cảm ơn.',
            ko: '내년에는 KBC와 협업하여 K-POP에 관한 새로운 프로그램을 공동 제작할 계획입니다. 시청자 여러분께서 많은 응원을 보내 주시기 바랍니다. 감사합니다.'
          }
        ]
      }
    ]
  },
  {
    id: '12',
    title: 'Bài 12: 회사 면접 (Phỏng vấn xin việc)',
    type: 'Phiên dịch',
    parts: [
      {
        id: '12-1',
        title: 'Phiên dịch 1: Phỏng vấn vị trí kế toán xuất nhập khẩu',
        isInterpretation: true,
        items: [
          {
            vi: 'Cảm ơn chị đã tham gia buổi phỏng vấn của công ty. Chị đã làm ở công ty Hàn Quốc bao giờ chưa?',
            ko: '회사 면접에 응해주셔서 감사합니다. 이전에 한국 회사에서 일한 적이 있나요?'
          },
          {
            vi: 'Xin chào anh. Đây là lần đầu tiên tôi nộp hồ sơ vào một công ty của Hàn Quốc ạ.',
            ko: '안녕하세요? 제가 한국 회사에 서류를 제출한 것은 이번이 처음입니다.'
          },
          {
            vi: 'Chị ứng tuyển vào vị trí kế toán xuất nhập khẩu, vị trí đòi hỏi phải có kinh nghiệm. Trước đây chị đã làm công việc gì?',
            ko: '수출입 회계(사) 직무에 지원하셨는데 그 업무에는 경험이 필요합니다. 이전에는 어떤 일을 하셨습니까?'
          },
          {
            vi: 'Tôi đã có 1 năm làm kế toán trưởng ở 1 công ty thương mại. Trước đó, tôi đã có 2 năm làm nhân viên thu ngân, kế toán.',
            ko: '저는 1년 동안 무역 회사에서 경리 부장으로 일했습니다. 그전에는 2년을 일반 경리와 회계사로 일했습니다.'
          },
          {
            vi: 'Chị biết tiếng Hàn đúng không? Lý do chị học tiếng Hàn là gì?',
            ko: '한국어를 할 수 있는 건 맞으시죠? 한국어를 공부하는 이유가 무엇입니까?'
          },
          {
            vi: 'Hiện nay có nhiều công ty Hàn Quốc vào Việt Nam đầu tư. Tôi muốn xin việc ở công ty Hàn Quốc nên đã đi học tiếng Hàn.',
            ko: '현재 많은 한국 기업이 베트남에 투자하고 있습니다. 저는 한국 회사에 지원하고 싶어서 한국어를 공부했습니다.'
          },
          {
            vi: 'Tôi thấy chị viết trong CV là sẽ quyết tâm học để thi đỗ TOPIK 4. Chị có thể chia sẻ là vì sao không?',
            ko: 'CV에 TOPIK 4급에 합격하기 위해 열심히 공부하겠다고 쓰셨습니다. 그 이유를 설명해 주시기 바랍니다.'
          },
          {
            vi: 'Vì tôi muốn gắn bó với công ty lâu dài. Tôi sẽ cố gắng để sử dụng thành thạo tiếng Hàn trong giao tiếp và phục vụ công việc.',
            ko: '회사에서 오래 일하고 싶기 때문입니다. 저는 의사소통을 할 때나 업무를 수행할 때 한국어를 유창하게 사용할 수 있도록 노력하겠습니다.'
          },
          {
            vi: 'Lý do chị nộp hồ sơ vào công ty chúng tôi là gì?',
            ko: '우리 회사에 지원한 이유는 무엇습니까?'
          },
          {
            vi: 'Công ty thương mại Sejong là công ty đã hoạt động lâu năm ở Việt Nam, kết quả kinh doanh được đánh giá tốt. Vị trí tuyển dụng lại rất phù hợp với chuyên môn của tôi.',
            ko: '세종무역회사는 베트남에서 다년간 영업하면서 좋은 실적을 내고 있는 회사입니다. 그리고 저는 채용 분야의 전문 지식을 가지고 있습니다.'
          },
          {
            vi: 'Làm việc ở công ty chúng tôi sẽ phải chịu áp lực cao, chị có tự tin không?',
            ko: '우리 회사에서 일하면 많은 스트레스를 받을 텐데, 자신 있으십니까?'
          },
          {
            vi: 'Tôi nghĩ rằng tôi sẽ làm được. Tôi muốn thử sức với công việc có áp lực cao. Điều đó giúp tôi tích lũy thêm nhiều kinh nghiệm.',
            ko: '저는 할 수 있다고 생각합니다. 긴장감이 있는 일에 도전하고 싶습니다. 제가 더 많은 경험을 얻는 데 도움이 되기 때문입니다.'
          }
        ]
      }
    ]
  }
];

// Lịch ôn tập đếm ngược đến ngày thi 29/12/2026
const STUDY_SCHEDULE = [
  { date: '2026-12-23', label: '23/12', title: 'Ôn Bài 2 & Bài 3', desc: 'Biên dịch Xuất nhập cảnh + Phiên dịch Sân bay' },
  { date: '2026-12-24', label: '24/12', title: 'Ôn Bài 4 & Bài 5', desc: 'Biên dịch Du lịch + Phiên dịch Hướng dẫn du lịch' },
  { date: '2026-12-25', label: '25/12', title: 'Ôn Bài 6 (옛날이야기)', desc: 'Truyện cổ tích Sự tích Hồ Gươm & Cây khế' },
  { date: '2026-12-26', label: '26/12', title: 'Ôn Bài 7 & Bài 9', desc: 'Bệnh viện/Nhà thuốc + Phim truyền hình Việt Nam' },
  { date: '2026-12-27', label: '27/12', title: 'Ôn Bài 10 & Bài 12', desc: 'Phỏng vấn ngôi sao + Phỏng vấn xin việc' },
  { date: '2026-12-28', label: '28/12', title: 'Tổng ôn toàn bộ (Lần 1)', desc: 'Ôn lại toàn bộ tab "Cần ôn lại" & luyện tốc độ' },
  { date: '2026-12-29', label: '29/12', title: 'Tổng ôn & Ngày thi 🎯', desc: 'Xem lướt ghi chú từ vựng, giữ tinh thần tự tin!' }
];

// Tạo URL Google Translate TTS qua API proxy trên Vercel (không cắt câu để API tự ghép đủ)
function getTTSUrl(text, lang) {
  const safeText = (text || '').trim();
  return `/api/tts?tl=${lang}&q=${encodeURIComponent(safeText)}`;
}

// Khóa lưu trữ danh sách tài khoản (mỗi tài khoản có tiến độ riêng)
const USERS_STORAGE_KEY = 'manku_multi_users_list';
const CURRENT_USER_KEY = 'manku_multi_current_user';

export default function App() {
  // Quản lý tài khoản đăng nhập
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return localStorage.getItem(CURRENT_USER_KEY) || '';
    } catch {
      return '';
    }
  });
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  // State tiến độ & lịch học RIÊNG theo từng tài khoản
  const [progress, setProgress] = useState({});
  const [completedDays, setCompletedDays] = useState({});

  // Tải tiến độ khi currentUser thay đổi
  useEffect(() => {
    if (!currentUser) {
      setProgress({});
      setCompletedDays({});
      return;
    }
    try {
      const savedProg = localStorage.getItem(`manku_user_${currentUser}_progress`);
      const savedDays = localStorage.getItem(`manku_user_${currentUser}_days`);
      setProgress(savedProg ? JSON.parse(savedProg) : {});
      setCompletedDays(savedDays ? JSON.parse(savedDays) : {});
    } catch {
      setProgress({});
      setCompletedDays({});
    }
  }, [currentUser]);

  // Lưu tiến độ riêng khi thay đổi
  useEffect(() => {
    if (!currentUser) return;
    try {
      localStorage.setItem(`manku_user_${currentUser}_progress`, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress, currentUser]);

  useEffect(() => {
    if (!currentUser) return;
    try {
      localStorage.setItem(`manku_user_${currentUser}_days`, JSON.stringify(completedDays));
    } catch {
      // ignore storage errors
    }
  }, [completedDays, currentUser]);

  // State điều hướng & luyện tập
  const [activeView, setActiveView] = useState('practice');
  const [selectedLessonId, setSelectedLessonId] = useState(LESSONS_DATA[0].id);
  const [selectedPartIndex, setSelectedPartIndex] = useState(0);
  const [stage, setStage] = useState('sentence');
  const [practiceMode, setPracticeMode] = useState('text');
  const [direction, setDirection] = useState('vi-ko');
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [checkResult, setCheckResult] = useState(null);

  // State Giai đoạn 2
  const [paraInputs, setParaInputs] = useState({});
  const [paraRevealed, setParaRevealed] = useState({});
  const [showNA2Answer, setShowNA2Answer] = useState(false);

  // State ghi âm
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlobUrl, setAudioBlobUrl] = useState(null);
  const [recordError, setRecordError] = useState('');
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  // Xử lý Đăng ký / Đăng nhập
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    const uname = usernameInput.trim().toLowerCase();
    const pwd = passwordInput.trim();
    if (!uname || !pwd) {
      setAuthError('Vui lòng nhập đầy đủ tên tài khoản và mật khẩu.');
      return;
    }
    let users = {};
    try {
      users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '{}');
    } catch {
      users = {};
    }

    if (authMode === 'register') {
      if (users[uname]) {
        setAuthError('Tên tài khoản này đã tồn tại. Vui lòng chọn tên khác hoặc chuyển sang Đăng nhập.');
        return;
      }
      users[uname] = { password: pwd, createdAt: new Date().toISOString() };
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
      localStorage.setItem(CURRENT_USER_KEY, uname);
      setCurrentUser(uname);
    } else {
      if (!users[uname] || users[uname].password !== pwd) {
        setAuthError('Sai tên tài khoản hoặc mật khẩu.');
        return;
      }
      localStorage.setItem(CURRENT_USER_KEY, uname);
      setCurrentUser(uname);
    }
    setUsernameInput('');
    setPasswordInput('');
  };

  const handleLogout = () => {
    stopRecording();
    localStorage.removeItem(CURRENT_USER_KEY);
    setCurrentUser('');
  };

  // Màn hình Đăng nhập / Đăng ký khi chưa đăng nhập
  if (!currentUser) {
    return (
      <div className="min-h-screen w-full bg-[#ECE9F6] flex items-center justify-center p-4 font-sans">
        <div className="w-full max-w-md bg-white rounded-3xl p-7 shadow-sm border border-white/80 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#121212] text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-[#1A1A1A] leading-tight">
                Ôn tập biên phiên dịch cùng Manku
              </h1>
              <p className="text-xs text-neutral-500 mt-0.5">
                Bản nhiều người dùng — Mỗi tài khoản lưu tiến độ riêng
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 bg-[#F4F2FA] p-1.5 rounded-2xl">
            <button
              type="button"
              onClick={() => {
                setAuthMode('login');
                setAuthError('');
              }}
              className={`py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                authMode === 'login' ? 'bg-[#121212] text-white' : 'text-neutral-600'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" /> Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('register');
                setAuthError('');
              }}
              className={`py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                authMode === 'register' ? 'bg-[#121212] text-white' : 'text-neutral-600'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" /> Tạo tài khoản
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-neutral-600 mb-1.5">
                Tên tài khoản (không dấu, ví dụ: minhanh)
              </label>
              <input
                type="text"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder="Nhập tên tài khoản..."
                className="w-full rounded-2xl border border-neutral-200 bg-[#FAF9FD] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#121212]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-600 mb-1.5">
                Mật khẩu
              </label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Nhập mật khẩu..."
                className="w-full rounded-2xl border border-neutral-200 bg-[#FAF9FD] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#121212]"
              />
            </div>

            {authError && (
              <p className="text-xs font-semibold text-rose-600 bg-rose-50 px-3 py-2 rounded-xl border border-rose-200">
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-[#121212] text-white text-sm font-bold hover:opacity-90 transition"
            >
              {authMode === 'login' ? 'Đăng nhập để học' : 'Tạo tài khoản & Bắt đầu học'}
            </button>
          </form>

          <p className="text-[11px] text-center text-neutral-400">
            Tiến độ từng người được tách riêng theo tài khoản trên trình duyệt này.
          </p>
        </div>
      </div>
    );
  }

  // Lấy dữ liệu bài hiện tại
  const currentLesson = LESSONS_DATA.find((l) => l.id === selectedLessonId) || LESSONS_DATA[0];
  const currentPart = currentLesson.parts[selectedPartIndex] || currentLesson.parts[0];
  const currentItem = currentPart.items[sentenceIndex] || currentPart.items[0];
  const currentKey = `${currentPart.id}-${sentenceIndex}`;

  const sourceText = direction === 'vi-ko' ? currentItem.vi : currentItem.ko;
  const targetText = direction === 'vi-ko' ? currentItem.ko : currentItem.vi;
  const sourceLang = direction === 'vi-ko' ? 'vi' : 'ko';
  const sourceLabel = direction === 'vi-ko' ? 'Tiếng Việt' : 'Tiếng Hàn';
  const targetLabel = direction === 'vi-ko' ? 'Tiếng Hàn' : 'Tiếng Việt';

  // Đếm ngược ngày thi 29/12/2026
  const examDate = new Date('2026-12-29T08:00:00+07:00');
  const today = new Date();
  const daysLeft = Math.max(0, Math.ceil((examDate - today) / (1000 * 60 * 60 * 24)));

  const getLessonCompletion = (lesson) => {
    let total = 0;
    let correct = 0;
    lesson.parts.forEach((p) => {
      p.items.forEach((_, idx) => {
        total += 1;
        if (progress[`${p.id}-${idx}`] === 'correct') correct += 1;
      });
    });
    return { correct, total, percent: total ? Math.round((correct / total) * 100) : 0 };
  };

  const reviewItems = [];
  LESSONS_DATA.forEach((lesson) => {
    lesson.parts.forEach((part) => {
      part.items.forEach((item, idx) => {
        const key = `${part.id}-${idx}`;
        if (progress[key] === 'wrong') reviewItems.push({ key, lesson, part, item, idx });
      });
    });
  });

  const goToSentence = (newIdx) => {
    if (newIdx < 0 || newIdx >= currentPart.items.length) return;
    stopRecording();
    setSentenceIndex(newIdx);
    setUserInput('');
    setShowAnswer(false);
    setCheckResult(null);
    setAudioBlobUrl(null);
  };

  const selectLesson = (lessonId) => {
    stopRecording();
    setActiveView('practice');
    setSelectedLessonId(lessonId);
    setSelectedPartIndex(0);
    setSentenceIndex(0);
    setUserInput('');
    setShowAnswer(false);
    setCheckResult(null);
    setAudioBlobUrl(null);
    setParaInputs({});
    setParaRevealed({});
  };

  const normalizeText = (str) =>
    (str || '')
      .toLowerCase()
      .replace(/[.,!?;:"'()\[\]{}\/~`@#$%^&*_+=<>-]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

  const handleCheckAnswer = () => {
    if (!userInput.trim()) return;
    const isCorrect = normalizeText(userInput) === normalizeText(targetText);
    const result = isCorrect ? 'correct' : 'wrong';
    setCheckResult(result);
    setShowAnswer(true);
    markProgress(currentKey, result);
  };

  const markProgress = (key, status) => {
    setProgress((prev) => ({ ...prev, [key]: status }));
  };

  const startRecording = async () => {
    setRecordError('');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setRecordError('Trình duyệt không hỗ trợ ghi âm Micro.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioBlobUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      recorder.start();
      mediaRecorderRef.current = recorder;
      setIsRecording(true);
    } catch {
      setIsRecording(false);
      setRecordError('Không thể truy cập Micro. Hãy kiểm tra quyền Micro trên trình duyệt.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const currentStatus = progress[currentKey];

  return (
    <div className="min-h-screen w-full bg-[#ECE9F6] text-[#1A1A1A] p-4 lg:p-6 font-sans">
      <div className="w-full flex flex-col lg:flex-row gap-6 items-start">
        {/* SIDEBAR */}
        <aside className="w-full lg:w-[340px] xl:w-[380px] shrink-0 lg:sticky lg:top-6 space-y-4">
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-white/80">
            <div className="flex items-center justify-between gap-2 mb-3 pb-3 border-b border-neutral-100">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-full bg-[#E0E7FF] text-[#3730A3] flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold truncate">{currentUser}</span>
              </div>
              <button
                onClick={handleLogout}
                className="text-[11px] font-bold text-rose-600 hover:bg-rose-50 px-2.5 py-1.5 rounded-xl flex items-center gap-1 shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" /> Đăng xuất
              </button>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-[#121212] text-white flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-bold text-base leading-tight">
                  Ôn tập biên phiên dịch cùng Manku
                </h1>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Đếm ngược thi 29/12/2026: <strong className="text-[#121212]">{daysLeft} ngày</strong>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1.5 bg-[#F4F2FA] p-1.5 rounded-2xl mb-4">
              <button
                onClick={() => setActiveView('practice')}
                className={`py-2 px-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  activeView === 'practice'
                    ? 'bg-[#121212] text-white shadow-sm'
                    : 'text-neutral-600 hover:text-black'
                }`}
              >
                Luyện tập
              </button>
              <button
                onClick={() => setActiveView('review')}
                className={`py-2 px-2 rounded-xl text-xs font-semibold whitespace-nowrap transition relative ${
                  activeView === 'review'
                    ? 'bg-[#121212] text-white shadow-sm'
                    : 'text-neutral-600 hover:text-black'
                }`}
              >
                Cần ôn
                {reviewItems.length > 0 && (
                  <span className="ml-1 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] rounded-full bg-rose-500 text-white">
                    {reviewItems.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveView('schedule')}
                className={`py-2 px-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  activeView === 'schedule'
                    ? 'bg-[#121212] text-white shadow-sm'
                    : 'text-neutral-600 hover:text-black'
                }`}
              >
                Lịch ôn
              </button>
            </div>

            <div className="space-y-2.5 max-h-[60vh] overflow-y-auto pr-1">
              {LESSONS_DATA.map((lesson, idx) => {
                const style = PASTEL_STYLES[idx % PASTEL_STYLES.length];
                const stat = getLessonCompletion(lesson);
                const isSelected = activeView === 'practice' && lesson.id === selectedLessonId;

                return (
                  <button
                    key={lesson.id}
                    onClick={() => selectLesson(lesson.id)}
                    className={`w-full text-left p-3.5 rounded-2xl transition border-2 ${style.bg} ${
                      isSelected ? 'border-[#121212] shadow-sm' : 'border-transparent hover:border-black/20'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full mb-1 ${style.badge} ${style.accent}`}>
                          {lesson.type}
                        </span>
                        <div className="font-bold text-sm leading-snug text-[#1A1A1A]">
                          {lesson.title}
                        </div>
                      </div>
                      <span className="text-xs font-bold bg-white/80 px-2 py-0.5 rounded-full shrink-0">
                        {stat.correct}/{stat.total}
                      </span>
                    </div>
                    <div className="mt-2.5 w-full bg-white/70 h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${style.bar}`}
                        style={{ width: `${stat.percent}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 w-full min-w-0 space-y-4">
          {activeView === 'schedule' ? (
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-white/80 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Calendar className="w-5 h-5" /> Lịch ôn tập của {currentUser}
                  </h2>
                  <p className="text-sm text-neutral-500 mt-1">
                    Phân bổ từ 23/12 đến ngày thi <strong>29/12/2026</strong>.
                  </p>
                </div>
                <div className="bg-[#FFE1EC] text-[#9D174D] px-4 py-2 rounded-2xl font-bold text-sm">
                  Còn {daysLeft} ngày 🎯
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {STUDY_SCHEDULE.map((day, idx) => {
                  const done = !!completedDays[day.date];
                  const style = PASTEL_STYLES[idx % PASTEL_STYLES.length];
                  return (
                    <div
                      key={day.date}
                      onClick={() =>
                        setCompletedDays((prev) => ({ ...prev, [day.date]: !prev[day.date] }))
                      }
                      className={`cursor-pointer p-4 rounded-2xl border-2 transition flex items-start gap-3 ${style.bg} ${
                        done ? 'border-[#121212] opacity-80' : 'border-transparent hover:border-black/20'
                      }`}
                    >
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xs shrink-0 ${
                          done ? 'bg-[#121212] text-white' : 'bg-white text-[#121212]'
                        }`}
                      >
                        {done ? <Check className="w-5 h-5" /> : day.label}
                      </div>
                      <div className="flex-1">
                        <div className={`font-bold text-sm ${done ? 'line-through' : ''}`}>
                          {day.title}
                        </div>
                        <p className="text-xs text-neutral-700 mt-1">{day.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : activeView === 'review' ? (
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-white/80 space-y-5">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-rose-500" />
                Câu cần ôn lại của {currentUser} ({reviewItems.length})
              </h2>

              {reviewItems.length === 0 ? (
                <div className="bg-[#DCFCE7] text-[#166534] rounded-2xl p-8 text-center">
                  <CheckCircle2 className="w-10 h-10 mx-auto mb-2" />
                  <p className="font-bold">Tuyệt vời! Bạn không có câu nào cần ôn lại.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {reviewItems.map(({ key, lesson, part, item }) => (
                    <div key={key} className="p-4 rounded-2xl bg-[#FFF1F2] border border-rose-200 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-rose-700">
                          {lesson.title} • {part.title}
                        </span>
                        <button
                          onClick={() => markProgress(key, 'correct')}
                          className="px-3 py-1.5 rounded-xl bg-[#121212] text-white text-xs font-semibold flex items-center gap-1 hover:opacity-90"
                        >
                          <Check className="w-3.5 h-3.5" /> Đã thuộc
                        </button>
                      </div>
                      <p className="text-sm font-medium text-neutral-900">
                        {direction === 'vi-ko' ? item.vi : item.ko}
                      </p>
                      <p className="text-sm text-neutral-700 bg-white/80 p-2.5 rounded-xl">
                        {direction === 'vi-ko' ? item.ko : item.vi}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-white/80 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold">{currentLesson.title}</h2>
                    {currentPart.note && (
                      <p className="text-xs text-neutral-600 bg-[#FEF3C7] inline-block px-3 py-1 rounded-full mt-1.5 font-medium">
                        💡 {currentPart.note}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => setDirection((d) => (d === 'vi-ko' ? 'ko-vi' : 'vi-ko'))}
                    className="px-4 py-2 rounded-2xl bg-[#121212] text-white text-xs font-bold flex items-center gap-2 hover:opacity-90 transition"
                  >
                    <ArrowLeftRight className="w-4 h-4" />
                    {direction === 'vi-ko' ? 'Việt → Hàn' : 'Hàn → Việt'}
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {currentLesson.parts.map((part, idx) => (
                    <button
                      key={part.id}
                      onClick={() => {
                        stopRecording();
                        setSelectedPartIndex(idx);
                        setSentenceIndex(0);
                        setUserInput('');
                        setShowAnswer(false);
                        setCheckResult(null);
                        setAudioBlobUrl(null);
                        setParaInputs({});
                        setParaRevealed({});
                      }}
                      className={`px-3.5 py-2 rounded-2xl text-xs font-semibold transition border ${
                        idx === selectedPartIndex
                          ? 'bg-[#E0E7FF] border-[#121212] text-[#1A1A1A]'
                          : 'bg-[#F4F2FA] border-transparent text-neutral-600 hover:bg-[#E0E7FF]/50'
                      }`}
                    >
                      {part.title}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-neutral-100">
                  <div className="flex gap-2">
                    <button
                      onClick={() => setStage('sentence')}
                      className={`px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition ${
                        stage === 'sentence' ? 'bg-[#121212] text-white' : 'bg-[#F4F2FA] text-neutral-700'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" /> Giai đoạn 1: Từng câu
                    </button>
                    <button
                      onClick={() => setStage('paragraph')}
                      className={`px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition ${
                        stage === 'paragraph' ? 'bg-[#121212] text-white' : 'bg-[#F4F2FA] text-neutral-700'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" /> Giai đoạn 2: Cả đoạn
                    </button>
                  </div>

                  {stage === 'sentence' && (
                    <div className="flex gap-1.5 bg-[#F4F2FA] p-1 rounded-2xl">
                      <button
                        onClick={() => setPracticeMode('text')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                          practiceMode === 'text' ? 'bg-white shadow-sm text-black' : 'text-neutral-500'
                        }`}
                      >
                        Hiện chữ {sourceLabel}
                      </button>
                      <button
                        onClick={() => setPracticeMode('audioOnly')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1 ${
                          practiceMode === 'audioOnly' ? 'bg-white shadow-sm text-black' : 'text-neutral-500'
                        }`}
                      >
                        <Headphones className="w-3.5 h-3.5" /> Chỉ Audio
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {stage === 'sentence' ? (
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-white/80 space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#ECE9F6]">
                      Câu {sentenceIndex + 1} / {currentPart.items.length}
                    </span>
                    {currentStatus && (
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 ${
                          currentStatus === 'correct'
                            ? 'bg-[#DCFCE7] text-[#166534]'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {currentStatus === 'correct' ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Đã thuộc
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-3.5 h-3.5" /> Cần ôn lại
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  <div className="bg-[#F4F2FA] rounded-2xl p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs font-bold text-neutral-700 flex items-center gap-1.5">
                        <Play className="w-3.5 h-3.5" /> Audio câu nguồn ({sourceLabel})
                      </div>
                      <div className="flex items-center gap-3">
                        <a
                          href={currentItem.audioUrl || getTTSUrl(sourceText, sourceLang)}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] font-semibold text-[#3730A3] hover:underline"
                        >
                          Mở audio riêng ↗
                        </a>
                      </div>
                    </div>
                    <audio
                      key={`${currentKey}-${sourceLang}`}
                      controls
                      preload="metadata"
                      referrerPolicy="no-referrer"
                      src={currentItem.audioUrl || getTTSUrl(sourceText, sourceLang)}
                      className="w-full h-10"
                    />
                  </div>

                  {practiceMode === 'text' || showAnswer ? (
                    <div className="p-4 rounded-2xl bg-[#FFE1EC]/60 border border-[#FBCFE8] text-left">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#9D174D] mb-1">
                        Câu gốc ({sourceLabel})
                      </div>
                      <p className="text-base font-medium leading-relaxed text-[#1A1A1A]">
                        {sourceText}
                      </p>
                    </div>
                  ) : (
                    <div className="p-6 rounded-2xl bg-[#F4F2FA] text-center border-2 border-dashed border-neutral-300">
                      <Headphones className="w-7 h-7 mx-auto text-neutral-400 mb-2" />
                      <p className="text-sm font-semibold text-neutral-600">
                        Chế độ Chỉ Audio: Nghe câu ở trên và ghi âm dịch sang {targetLabel}
                      </p>
                    </div>
                  )}

                  {practiceMode === 'text' && (
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs font-bold text-neutral-600">
                          Nhập bản dịch ({targetLabel}) — ấn{' '}
                          <kbd className="px-1.5 py-0.5 rounded bg-neutral-200 text-neutral-800 text-[10px]">
                            Enter
                          </kbd>{' '}
                          để chấm điểm
                        </label>
                        <button
                          type="button"
                          onClick={handleCheckAnswer}
                          className="text-xs font-bold text-[#3730A3] hover:underline"
                        >
                          Kiểm tra ngay
                        </button>
                      </div>
                      <textarea
                        rows={3}
                        value={userInput}
                        onChange={(e) => {
                          setUserInput(e.target.value);
                          if (checkResult) setCheckResult(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleCheckAnswer();
                          }
                        }}
                        placeholder={`Gõ bản dịch ${targetLabel} rồi ấn Enter để kiểm tra...`}
                        className={`w-full rounded-2xl border-2 p-3.5 text-sm focus:outline-none transition ${
                          checkResult === 'correct'
                            ? 'border-green-500 bg-[#DCFCE7]/50 focus:ring-2 focus:ring-green-500'
                            : checkResult === 'wrong'
                            ? 'border-rose-500 bg-rose-50/70 focus:ring-2 focus:ring-rose-500'
                            : 'border-neutral-200 bg-[#FAF9FD] focus:ring-2 focus:ring-[#121212]'
                        }`}
                      />
                      {checkResult === 'correct' && (
                        <p className="mt-1.5 text-xs font-bold text-[#166534] flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" /> Chính xác! Bạn đã dịch khớp với đáp án mẫu.
                        </p>
                      )}
                      {checkResult === 'wrong' && (
                        <p className="mt-1.5 text-xs font-bold text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" /> Chưa khớp hoàn toàn (đã thêm vào Cần ôn lại).
                        </p>
                      )}
                    </div>
                  )}

                  <div className="space-y-2 p-3.5 rounded-2xl bg-[#F4F2FA]">
                    <div className="flex flex-wrap items-center gap-3">
                      {!isRecording ? (
                        <button
                          onClick={startRecording}
                          className="px-4 py-2 rounded-2xl bg-[#121212] text-white text-xs font-bold flex items-center gap-2 hover:opacity-90"
                        >
                          <Mic className="w-4 h-4" /> Ghi âm nói lại
                        </button>
                      ) : (
                        <button
                          onClick={stopRecording}
                          className="px-4 py-2 rounded-2xl bg-rose-600 text-white text-xs font-bold flex items-center gap-2 animate-pulse"
                        >
                          <Square className="w-4 h-4" /> Dừng ghi âm
                        </button>
                      )}

                      {audioBlobUrl && (
                        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                          <audio controls src={audioBlobUrl} className="w-full h-9" />
                          <button
                            onClick={() => setAudioBlobUrl(null)}
                            className="p-2 rounded-xl bg-white text-neutral-500 hover:text-rose-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>

                    {recordError && (
                      <p className="text-xs font-medium text-rose-600 bg-rose-50 px-3 py-2 rounded-xl border border-rose-200">
                        ⚠️ {recordError}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      onClick={() => setShowAnswer((v) => !v)}
                      className="px-5 py-2.5 rounded-2xl bg-[#E0E7FF] text-[#3730A3] text-xs font-bold flex items-center gap-2 hover:bg-[#C7D2FE] transition"
                    >
                      {showAnswer ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      {showAnswer ? 'Ẩn đáp án mẫu' : 'Xem đáp án mẫu'}
                    </button>

                    <div className="flex gap-2">
                      <button
                        onClick={() => goToSentence(sentenceIndex - 1)}
                        disabled={sentenceIndex === 0}
                        className="px-4 py-2.5 rounded-2xl border border-neutral-200 text-xs font-bold flex items-center gap-1 disabled:opacity-40 hover:bg-neutral-50"
                      >
                        <ChevronLeft className="w-4 h-4" /> Trước
                      </button>
                      <button
                        onClick={() => goToSentence(sentenceIndex + 1)}
                        disabled={sentenceIndex === currentPart.items.length - 1}
                        className="px-4 py-2.5 rounded-2xl bg-[#121212] text-white text-xs font-bold flex items-center gap-1 disabled:opacity-40 hover:opacity-90"
                      >
                        Tiếp <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {showAnswer && (
                    <div
                      className={`p-4 rounded-2xl border space-y-3 ${
                        checkResult === 'wrong'
                          ? 'bg-rose-50 border-rose-200'
                          : 'bg-[#DCFCE7] border-[#BBF7D0]'
                      }`}
                    >
                      <div
                        className={`text-[11px] font-bold uppercase tracking-wider ${
                          checkResult === 'wrong' ? 'text-rose-700' : 'text-[#166534]'
                        }`}
                      >
                        Đáp án mẫu ({targetLabel})
                      </div>
                      <p
                        className={`text-base font-medium leading-relaxed ${
                          checkResult === 'wrong' ? 'text-rose-950' : 'text-[#14532D]'
                        }`}
                      >
                        {targetText}
                      </p>
                      <div
                        className={`flex flex-wrap items-center gap-2 pt-2 border-t ${
                          checkResult === 'wrong' ? 'border-rose-200' : 'border-green-200'
                        }`}
                      >
                        <span
                          className={`text-xs font-semibold mr-1 ${
                            checkResult === 'wrong' ? 'text-rose-700' : 'text-[#166534]'
                          }`}
                        >
                          Tự đánh giá lại (nếu dịch đồng nghĩa):
                        </span>
                        <button
                          onClick={() => {
                            setCheckResult('correct');
                            markProgress(currentKey, 'correct');
                          }}
                          className="px-4 py-2 rounded-xl bg-[#166534] text-white text-xs font-bold flex items-center gap-1.5 hover:opacity-90"
                        >
                          <Check className="w-3.5 h-3.5" /> Đúng rồi
                        </button>
                        <button
                          onClick={() => {
                            setCheckResult('wrong');
                            markProgress(currentKey, 'wrong');
                          }}
                          className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold flex items-center gap-1.5 hover:opacity-90"
                        >
                          <RotateCcw className="w-3.5 h-3.5" /> Chưa đúng (Ôn lại)
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-white/80 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-neutral-100">
                    <div>
                      <h3 className="font-bold text-base">Dịch cả đoạn (chia theo từng câu)</h3>
                      <p className="text-xs text-neutral-500">
                        Điền đáp án tương ứng với từng câu để dễ đối chiếu.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        const allShown = currentPart.items.every((_, idx) => paraRevealed[idx]);
                        const next = {};
                        currentPart.items.forEach((_, idx) => {
                          next[idx] = !allShown;
                        });
                        setParaRevealed(next);
                      }}
                      className="px-4 py-2 rounded-2xl bg-[#121212] text-white text-xs font-bold"
                    >
                      {currentPart.items.every((_, idx) => paraRevealed[idx])
                        ? 'Ẩn tất cả đáp án'
                        : 'Hiện tất cả đáp án'}
                    </button>
                  </div>

                  <div className="space-y-4">
                    {currentPart.items.map((item, idx) => {
                      const key = `${currentPart.id}-${idx}`;
                      const sText = direction === 'vi-ko' ? item.vi : item.ko;
                      const tText = direction === 'vi-ko' ? item.ko : item.vi;
                      const isRevealed = !!paraRevealed[idx];
                      const status = progress[key];

                      return (
                        <div
                          key={key}
                          className="p-4 rounded-2xl bg-[#FAF9FD] border border-neutral-200 space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-medium leading-relaxed text-[#1A1A1A]">
                              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#121212] text-white text-xs font-bold mr-2">
                                {idx + 1}
                              </span>
                              {sText}
                            </p>
                            {status && (
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                                  status === 'correct'
                                    ? 'bg-[#DCFCE7] text-[#166534]'
                                    : 'bg-rose-100 text-rose-700'
                                }`}
                              >
                                {status === 'correct' ? 'Đúng' : 'Ôn lại'}
                              </span>
                            )}
                          </div>

                          <textarea
                            rows={2}
                            value={paraInputs[idx] || ''}
                            onChange={(e) =>
                              setParaInputs((prev) => ({ ...prev, [idx]: e.target.value }))
                            }
                            placeholder={`Nhập bản dịch câu ${idx + 1}...`}
                            className="w-full rounded-xl border border-neutral-200 bg-white p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#121212]"
                          />

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              onClick={() =>
                                setParaRevealed((prev) => ({ ...prev, [idx]: !prev[idx] }))
                              }
                              className="px-3 py-1.5 rounded-xl bg-[#E0E7FF] text-[#3730A3] text-xs font-bold"
                            >
                              {isRevealed ? 'Ẩn đáp án' : 'Check đáp án câu này'}
                            </button>
                            <button
                              onClick={() => markProgress(key, 'correct')}
                              className="px-3 py-1.5 rounded-xl bg-[#DCFCE7] text-[#166534] text-xs font-bold"
                            >
                              Đúng
                            </button>
                            <button
                              onClick={() => markProgress(key, 'wrong')}
                              className="px-3 py-1.5 rounded-xl bg-rose-100 text-rose-700 text-xs font-bold"
                            >
                              Ôn lại
                            </button>
                          </div>

                          {isRevealed && (
                            <div className="p-3 rounded-xl bg-[#DCFCE7]/70 text-sm text-[#14532D] font-medium">
                              {tText}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* KHUNG MẪU CÔNG VĂN NA2 (CHỈ HIỆN Ở BÀI 2 - BIÊN DỊCH 2) */}
              {currentPart.id === '2-2' && (
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-white/80 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-neutral-100">
                    <div>
                      <h3 className="font-bold text-base">
                        Mẫu công văn nhập cảnh NA2 (Tiếng Việt)
                      </h3>
                      <p className="text-xs text-neutral-500">
                        Đối chiếu trực tiếp mẫu công văn tiếng Việt (Ảnh 1) và đáp án dịch tiếng Hàn (Ảnh 2).
                      </p>
                    </div>
                    <button
                      onClick={() => setShowNA2Answer((v) => !v)}
                      className="px-4 py-2 rounded-2xl bg-[#E0E7FF] text-[#3730A3] text-xs font-bold flex items-center gap-1.5 hover:bg-[#C7D2FE] transition"
                    >
                      {showNA2Answer ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      {showNA2Answer ? 'Ẩn đáp án tiếng Hàn' : 'Xem đáp án tiếng Hàn (Ảnh 2)'}
                    </button>
                  </div>

                  {/* Ảnh 1: Mẫu NA2 tiếng Việt */}
                  <div className="border-2 border-neutral-300 rounded-2xl p-4 sm:p-5 bg-[#FAF9FD] text-xs leading-relaxed space-y-3">
                    <div className="text-center font-bold text-base text-[#1A1A1A]">
                      Mẫu công văn nhập cảnh
                    </div>
                    <div className="flex flex-col sm:flex-row justify-between gap-3">
                      <div className="space-y-0.5">
                        <div className="font-bold">________________ (1)</div>
                        <div><strong>Trụ sở tại:</strong> ________________________</div>
                        <div><strong>Điện thoại:</strong> ______________________</div>
                        <div><strong>Số:</strong> ____________________________</div>
                        <div className="italic">V/v nhập cảnh của khách nước ngoài</div>
                      </div>
                      <div className="text-right text-[11px] text-neutral-600">
                        <div className="font-semibold">Mẫu (Form) NA2</div>
                        <div>Ban hành kèm theo thông tư số 04/2015/TT-BCA</div>
                        <div>ngày 05 tháng 01 năm 2015</div>
                      </div>
                    </div>

                    <div className="text-center font-bold text-sm pt-1">
                      Kính gửi: CỤC QUẢN LÝ XUẤT NHẬP CẢNH (BỘ CÔNG AN)
                    </div>

                    <p>
                      ________________ (1) đề nghị Cục Quản lý xuất nhập cảnh xem xét việc nhập cảnh của ________________ người nước ngoài, cụ thể như sau:
                    </p>

                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-neutral-400 text-[11px] text-center bg-white">
                        <thead>
                          <tr>
                            <th className="border border-neutral-400 p-1.5" rowSpan={2}>Số TT</th>
                            <th className="border border-neutral-400 p-1.5" rowSpan={2}>Họ tên<br />(chữ in hoa)</th>
                            <th className="border border-neutral-400 p-1.5" rowSpan={2}>Giới tính</th>
                            <th className="border border-neutral-400 p-1.5" rowSpan={2}>Ngày tháng năm sinh</th>
                            <th className="border border-neutral-400 p-1.5" colSpan={2}>Quốc tịch</th>
                            <th className="border border-neutral-400 p-1.5" rowSpan={2}>Số, loại hộ chiếu</th>
                            <th className="border border-neutral-400 p-1.5" rowSpan={2}>Chức vụ hoặc nghề nghiệp</th>
                          </tr>
                          <tr>
                            <th className="border border-neutral-400 p-1">Gốc</th>
                            <th className="border border-neutral-400 p-1">Hiện nay</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-neutral-400 p-2 h-8">1</td>
                            <td className="border border-neutral-400 p-2"></td>
                            <td className="border border-neutral-400 p-2"></td>
                            <td className="border border-neutral-400 p-2"></td>
                            <td className="border border-neutral-400 p-2"></td>
                            <td className="border border-neutral-400 p-2"></td>
                            <td className="border border-neutral-400 p-2"></td>
                            <td className="border border-neutral-400 p-2"></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="space-y-1">
                      <div>Được nhập cảnh Việt Nam ______ lần, từ ngày ____/____/____ đến ngày ____/____/____</div>
                      <div>Với mục đích: ________________________________________________</div>
                      <div>Chương trình hoạt động tại các địa phương: __________________________</div>
                      <div>Dự kiến địa chỉ tạm trú tại: ____________________________________</div>
                      <div>Cơ quan, tổ chức đón tiếp, quản lý: ______________________________</div>
                      <div>Đề nghị Cục Quản lý XNC: (2) ____________________________________</div>
                      <div className="pl-3">- Thông báo cho cơ quan đại diện Việt Nam tại nước ____________ để cấp thị thực.</div>
                      <div className="pl-3">- Giải quyết cho khách nhận thị thực tại cửa khẩu ____________ lý do ____________</div>
                      <div>- Đề nghị khác (3) ______________________________________________</div>
                    </div>

                    <div className="flex justify-between pt-3 font-semibold">
                      <div className="italic">Nơi nhận:</div>
                      <div className="text-center">
                        <div>Thủ trưởng cơ quan/tổ chức</div>
                        <div className="text-[11px] font-normal italic">(Ký, ghi rõ họ tên, chức vụ, đóng dấu)</div>
                      </div>
                    </div>
                  </div>

                  {/* Ảnh 2: Đáp án dịch tiếng Hàn mẫu NA2 */}
                  {showNA2Answer && (
                    <div className="border-2 border-[#BBF7D0] rounded-2xl p-4 sm:p-5 bg-[#DCFCE7]/50 text-xs leading-relaxed space-y-3 text-[#14532D]">
                      <div className="font-bold text-sm">
                        Đáp án dịch: Nội dung Mẫu công văn nhập cảnh (NA2 양식)
                      </div>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>
                          <strong>Góc trên bên phải:</strong> NA2 양식 | 04/2015/TT-BCA 시행규칙에 따라 발행 | 2015년 01월 05일
                        </li>
                        <li>
                          <strong>Góc trên bên trái:</strong>
                          <ul className="list-circle pl-5 mt-0.5 space-y-0.5">
                            <li>Cơ quan/Tổ chức: ____ (1)</li>
                            <li>Trụ sở chính (본사):</li>
                            <li>Số điện thoại (전화번호):</li>
                            <li>Về việc nhập cảnh của khách nước ngoài (외국 손님의 입국에 관하여)</li>
                          </ul>
                        </li>
                        <li><strong>Kính gửi:</strong> 수신: 출입국 관리국 (공안부)</li>
                        <li><strong>Nội dung đề nghị:</strong> ____ (1) 출입국 관리국에 외국인 __의 입국 심사를 요청하며 구체적으로 다음과 같습니다.</li>
                      </ul>

                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse border border-green-300 text-[11px] text-center bg-white">
                          <thead className="bg-green-100/70">
                            <tr>
                              <th className="border border-green-300 p-1.5">순서</th>
                              <th className="border border-green-300 p-1.5">이름/성명 (대문자)</th>
                              <th className="border border-green-300 p-1.5">성별</th>
                              <th className="border border-green-300 p-1.5">생년월일</th>
                              <th className="border border-green-300 p-1.5">국적 (원 / 현재)</th>
                              <th className="border border-green-300 p-1.5">여권번호/종류</th>
                              <th className="border border-green-300 p-1.5">직위 또는 직업</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="border border-green-300 p-2 h-8">1</td>
                              <td className="border border-green-300 p-2"></td>
                              <td className="border border-green-300 p-2"></td>
                              <td className="border border-green-300 p-2"></td>
                              <td className="border border-green-300 p-2"></td>
                              <td className="border border-green-300 p-2"></td>
                              <td className="border border-green-300 p-2"></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className="space-y-1">
                        <div className="font-bold">Thông tin chi tiết về việc nhập cảnh:</div>
                        <ul className="list-disc pl-5 space-y-0.5">
                          <li>베트남에 입국: __ 번 __/__/__ 부터 __/__/__ 까지</li>
                          <li>목적 (Mục đích):</li>
                          <li>현지 활동 프로그램 (Chương trình hoạt động tại địa phương):</li>
                          <li>예정(된) 임시 거주지 (Nơi tạm trú dự kiến):</li>
                          <li>접수 및 관리하는 기관, 단체 (Cơ quan, tổ chức đón tiếp và quản lý):</li>
                          <li>
                            출입국 관리국 요청 (2):
                            <ul className="list-square pl-5 mt-0.5 space-y-0.5">
                              <li>비자 발급을 위해 ________ 국가의 베트남 대표 기관에 통보합니다.</li>
                              <li>________ 국제 국경 검문소에서 비자를 받을 대상자를 응대합니다.</li>
                            </ul>
                          </li>
                          <li>다른 요청 (Yêu cầu khác):</li>
                          <li>수령처 (Nơi nhận) | 기관장/단체 (서명, 이름, 직위 명시 및 날인)</li>
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
