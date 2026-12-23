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
        title: 'Bài dịch 2: Mẫu công văn nhập cảnh (NA2 양식)',
        isInterpretation: false,
        note: '04/2015/TT-BCA 시행규칙에 따라 발행 | 2015년 01월 05일',
        items: [
          {
            vi: 'Kính gửi: Cục Quản lý xuất nhập cảnh (Bộ Công an)',
            ko: '수신: 출입국 관리국 (공안부)'
          },
          {
            vi: 'Cơ quan/Tổ chức đề nghị Cục Quản lý xuất nhập cảnh xét duyệt nhập cảnh cho người nước ngoài, cụ thể như sau:',
            ko: '출입국 관리국에 외국인의 입국 심사를 요청하며 구체적으로 다음과 같습니다.'
          },
          {
            vi: 'Đề nghị Cục Quản lý xuất nhập cảnh thông báo cho Cơ quan đại diện Việt Nam tại nước ... để cấp thị thực.',
            ko: '비자 발급을 위해 ... 국가의 베트남 대표 기관에 통보합니다.'
          },
          {
            vi: 'Mục 1 góc trên bên trái: Ghi chính xác tên công ty/tổ chức bảo lãnh, địa chỉ trụ sở chính và số điện thoại.',
            ko: '상단 좌측 (1)번 항목: 보증 회사·단체의 명칭, 본사 주소 및 전화번호 정확히 기입합니다.'
          },
          {
            vi: 'Mục thông tin nhập cảnh: Ghi rõ số lần nhập cảnh (1 lần hoặc nhiều lần) và thời gian nhập cảnh (từ ngày ~ đến ngày).',
            ko: '입국 정보란: 베트남 입국 횟수 (1회 또는 복수)와 입국 기간 (시작일 ~ 종료일)을 명시합니다.'
          },
          {
            vi: 'Mục 2: Đánh dấu vào 1 trong 2 nơi nhận visa. Chọn một phương án và để trống phương án còn lại.',
            ko: '(2)번 항목: 비자 받을 두 곳 중 한 곳에 표시하십시오. 선택 사항 중 하나를 선택하고 나머지는 비워 둡니다.'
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
            vi: 'Chào chị. Tôi đã chờ rất lâu mà vẫn chưa thấy hành lý của mình. / Vâng, anh đã tìm kỹ ở bên cạnh băng chuyền chưa ạ? Có thể ai đó đã nhấc nó xuống khỏi băng chuyền.',
            ko: '안녕하세요. 오랫동안 기다렸는데 제 짐을 못 찾고 있어요. / 네, 컨베이어 벨트 옆을 찾아보셨나요? 다른 사람이 컨베이어 벨트에서 손님 짐을 내렸을 수 있어요.'
          },
          {
            vi: 'Tôi đã tìm kỹ rồi. Hiện mọi người đã lấy hết hành lý, và trên băng chuyền không còn kiện hành lý nào. / Vậy, anh chờ một chút. Tôi sẽ thông báo ngay tới các nhân viên phụ trách để tìm hành lý cho anh.',
            ko: '주의 깊게 찾아봤어요. 현재 모든 사람들이 짐을 찾아 갔고, 컨베이어에는 더 이상 짐이 없습니다. / 그럼, 잠시만 기다려 주세요. 수하물을 찾을 수 있도록 담당 직원에게 이야기하겠습니다.'
          },
          {
            vi: 'Tôi có cần kê khai cụ thể hàng hóa trong đó không ạ? / Trước hết, anh mô tả sơ qua giúp tôi về hành lý của mình được không ạ?',
            ko: '그 안에 있는 물품을 자세히 적어야 할까요? / 먼저 / 우선, 손님의 수하물에 대해 간략하게 설명해 주시겠어요?'
          },
          {
            vi: 'Đó là chiếc vali màu xanh đậm. Tôi đã ghi đầy đủ họ tên, số điện thoại và địa chỉ của tôi ở Việt Nam. / Vâng, trong trường hợp không tìm được hành lý ngay, tôi sẽ hỗ trợ anh khai báo hành lý thất lạc ạ.',
            ko: '짙은 파란색 여행가방입니다. 제 이름, 전화번호와 베트남 주소를 모두 적었습니다. / 네, 짐을 바로 못 찾을 경우, 수하물 분실 신고를 도와 드리겠습니다.'
          },
          {
            vi: 'Cảm ơn chị. Nhưng nếu không tìm thấy thì tôi có được đền bù hay không? / Dạ có ạ. Anh sẽ được đền bù theo quy định. Anh đừng quá lo lắng.',
            ko: '감사합니다. 근데 짐을 못 찾으면 제가 보상을 받을 수 있을까요? / 네, 가능합니다. 규정에 따라 보상을 받으실 수 있습니다. 너무 걱정하지 마세요.'
          },
          {
            vi: 'Vâng, cảm ơn sự hỗ trợ rất nhiệt tình của chị ạ. / Không có gì ạ. Chúc anh may mắn.',
            ko: '네, 최선을 다해 도와 주셔서 감사합니다. / 아닙니다. 행운을 빕니다.'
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
            vi: 'Xin lỗi, chị cho tôi hỏi. Tôi là người nước ngoài thì có được làm thủ tục qua cổng kiểm soát tự động không ạ? / Dạ được ạ. Anh đã đăng ký ở Cục Quản lý xuất nhập cảnh thuộc Bộ Công an của Việt Nam chưa ạ?',
            ko: '실례합니다. 말씀 좀 묻겠습니다. 저는 외국인인데 자동 출입국 게이트를 통해 수속할 수 있을까요? / 네, 가능합니다. 베트남 공안부의 출입국 관리소에 등록하셨습니까?'
          },
          {
            vi: 'Tôi chưa. Vậy là lần này không được rồi. Tôi thấy nếu làm thủ tục ở cổng kiểm soát tự động thì sẽ rất nhanh. / Vâng, sân bay chúng tôi mới triển khai dịch vụ này.',
            ko: '아직 안 했어요. 이번에는 안 되겠네요. 저는 자동 출입국 게이트에서 수속하면 빠를 거라고 생각합니다. / 네, 저희 공항에서 이 서비스를 시행한 지 얼마 안 됐습니다.'
          },
          {
            vi: 'Khi đi đăng ký thì tôi phải chuẩn bị những giấy tờ gì ạ? / Anh cần có hộ chiếu, 01 ảnh chân dung và xuất trình thẻ thường trú hoặc tạm trú tại Việt Nam.',
            ko: '등록할 때 어떤 서류를 준비해야 합니까? / 여권, 증명 사진 한 장과 베트남 임시 거주증 또는 거주증을 제출해야 합니다.'
          },
          {
            vi: 'Tôi có thể nhờ nhân viên người Việt Nam của mình đi làm thay được không ạ? / Không thưa anh. Vì anh còn phải lăn vân tay và ký tên vào tờ khai.',
            ko: '제가 베트남 직원에게 수속을 대신 부탁해도 됩니까? / 안 됩니다. 신청서에 서명하고 지문을 찍어야 하기 때문입니다.'
          },
          {
            vi: 'Tôi có thể khai trước và đặt lịch hẹn không ạ? / Dạ có. Anh vào cổng thông tin điện tử của Bộ Công an, vào chuyên mục "Dịch vụ công" rồi làm theo hướng dẫn nhé.',
            ko: '제가 사전에 신청서를 미리 적고 예약할 수 있습니까? / 네, 가능합니다. 공안부의 포털 센터에 들어가서 공공 서비스 항목을 찾으신 후 지침에 따라 하시면 됩니다.'
          },
          {
            vi: 'Cảm ơn chị rất nhiều vì đã hướng dẫn tôi vô cùng chi tiết. / Không có gì ạ. Chúc anh bình an và thuận lợi.',
            ko: '자세하게 안내해 주셔서 감사합니다. / 아닙니다. 평안과 번영을 기원합니다.'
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
            vi: 'Xe buýt du lịch 2 tầng được trang bị nhiều tiện ích đa dạng. Thuyết minh tự động đa ngôn ngữ gồm: Anh, Pháp, Nga, Trung Quốc, Nhật, Hàn... nên rất thuận lợi cho du khách người nước ngoài.',
            ko: '하노이 2층 관광버스에는 다양한 장비와 편의시설이 있다. 먼저 영어, 프랑스어, 러시아어, 중국어, 일본어, 한국어를 포함한 자동 안내가 있어 외국인 여행객이 매우 편리하게 이용할 수 있다.'
          },
          {
            vi: 'Khách đi xe buýt du lịch 2 tầng sẽ được sử dụng wifi miễn phí, được tặng nước uống. Xe không có mái che ở tầng 2.',
            ko: '여행객들은 또한 무료로 와이파이를 이용할 수 있으며 생수도 무료로 제공된다. 버스 2층은 차양이 없다.'
          },
          {
            vi: 'Xe xuất phát và kết thúc tại khu vực quanh hồ Hoàn Kiếm và cứ 30 phút lại có một chuyến. Du khách có thể bắt đầu hành trình vào bất cứ thời gian nào từ 9h sáng đến 17h chiều.',
            ko: '버스의 출발지와 종착지는 모두 호안끼엠 호수 근처에 있으며 30분 간격으로 운행된다. 관광객들은 오전 9시부터 오후 5시까지 언제든지 여정을 시작할 수 있다.'
          },
          {
            vi: 'Trong trường hợp mua vé loại 24 giờ hoặc 48 giờ thì được đi miễn phí xe buýt sân bay và xe buýt Night tour.',
            ko: '24시간 또는 48시간 버스표를 구매할 경우 공항 버스와 나이트 투어/야간 관광 버스를 무료로 이용할 수 있다.'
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
          { vi: 'Mở cửa: 8h30 ~ 17h30 / Thứ năm, thứ bảy và chủ nhật hàng tuần', ko: '관람 시간: 08:30 ~ 17:30 / 매주 목요일, 토요일, 일요일' },
          { vi: 'Giá vé: 40.000 đồng/người/lượt', ko: '입장표 / 입장권: 40.000 동 / 1인 / 1회' },
          { vi: 'Không mang theo các chất cấm nguy hiểm.', ko: '위험한 금지 물품을 휴대하지 마십시오.' },
          { vi: 'Không mang đồ ăn, thức uống vào bảo tàng.', ko: '박물관 안에 음식이나 음료는 반입하지 마십시오.' },
          { vi: 'Không cầm, sờ, ngồi lên hiện vật, di chuyển hiện vật.', ko: '전시품을 잡거나 만지거나 전시품 위에 앉거나 전시품을 이동하는 것은 금지합니다.' }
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
            vi: 'Chào mừng anh đến thăm quan Dinh Độc lập. Trước tiên, tôi xin được giới thiệu đây là di tích lịch sử quốc gia đặc biệt của Việt Nam đấy ạ. / Vâng. Dinh Độc lập được xây dựng từ khi nào hả chị?',
            ko: '독립궁에 오신 것을 환영합니다. 우선, 베트남의 특별한 역사 유적지를 소개하겠습니다. / 네, 독립궁은 언제 지어졌나요?'
          },
          {
            vi: 'Dinh thự được bắt đầu xây dựng từ năm 1868 và hoàn tất vào năm 1871. Lúc đầu có tên là Dinh Norodom. / Ồ, tên dinh thự bằng tiếng Pháp à chị?',
            ko: '이 궁은 1868년에 짓기 시작해서 1871년에 완공되었습니다. 원래 이름은 노로돔궁전이었습니다. / 와, 이 궁 이름이 프랑스어였나요?'
          },
          {
            vi: 'Đúng thế ạ. Vì chính quyền Pháp đã thiết kế và xây dựng. Nó vừa là nơi ở vừa là nơi làm việc của toàn quyền Đông Dương cho tới năm 1945.',
            ko: '그렇습니다. 프랑스 정부가 설계하고 건설했기 때문입니다. 이곳은 1945년까지 인도차이나 총독 거주지이면서 근무지였습니다.'
          },
          {
            vi: 'Thế nó được đổi tên thành Dinh Độc lập từ khi nào ạ? / Từ năm 1954, khi đại diện chính phủ Pháp bàn giao Dinh Norodom lại cho Thủ tướng Ngô Đình Diệm.',
            ko: '그렇다면 독립궁은 언제 이름이 바뀌었나요? / 1954년 프랑스 정부 대표가 노로돔궁을 응오 딘 지엠 총리에게 넘겼을 때입니다.'
          },
          {
            vi: 'Dinh Độc lập hiện nay là do kiến trúc sư Ngô Viết Thụ thiết kế. Nó được khởi công xây dựng năm 1962 và khánh thành vào năm 1966.',
            ko: '현재의 독립궁은 건축가 응오 비엣 투가 설계했습니다. 이 궁은 1962년에 건설을 시작해서 1966년에 완공되었습니다.'
          }
        ]
      },
      {
        id: '5-2',
        title: 'Phiên dịch 2: Mua đồ lưu niệm',
        isInterpretation: true,
        items: [
          {
            vi: 'Chào chị. Tôi muốn mua đồ lưu niệm tặng bạn bè của mình nhân dịp sang Việt Nam công tác.',
            ko: '안녕하세요, 베트남에 출장 온 김에 제 친구에게 줄 기념품을 사고 싶어요.'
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
            vi: 'Khăn quàng cổ lụa tơ tằm đẹp thật ạ. Chị chọn giúp tôi 5 chiếc nhé.',
            ko: '실크 스카프가 정말 아름답네요. 5개 골라 주세요.'
          },
          {
            vi: 'Nếu vậy thì tôi lấy 3 chiếc màu xanh nhạt với các họa tiết khác nhau nhé.',
            ko: '그러면 무늬가 다른 연한 녹색으로 3개 살게요.'
          }
        ]
      },
      {
        id: '5-3',
        title: 'Bài dịch 3: Quảng cáo City Tour TP.HCM',
        isInterpretation: false,
        items: [
          { vi: 'Quảng cáo xe buýt City tour Thành phố Hồ Chí Minh', ko: '호찌민 시티투어 버스 광고' },
          { vi: 'Giờ khởi hành: Xe buýt khởi hành liên tục 30 phút/chuyến từ 09h00 - 21h00', ko: '출발 시간: 버스는 09:00 ~ 21:00 사이에 30분 간격으로 출발합니다.' },
          { vi: 'Giá vé: 149.000 VNĐ/vé. Trẻ em dưới 2 tuổi được miễn phí.', ko: '탑승권 가격: 149.000 VND/탑승권. 2세 미만은 무료입니다.' },
          { vi: 'Trẻ em dưới 12 tuổi luôn phải đi cùng người lớn. Vé đã mua không được hoàn hủy.', ko: '12세 미만 아동은 반드시 성인과 동행해야 합니다. 구매한 탑승권은 환불이 불가능합니다.' }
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
            vi: 'Hồ Gươm nằm ở trung tâm của thủ đô Hà Nội. Hồ Gươm không chỉ nổi tiếng là địa điểm du lịch hấp dẫn mà còn mang ý nghĩa lịch sử và văn hóa.',
            ko: '호그엄은 하노이 수도의 중심에 있다. 호그엄은 매력적인 관광지로 유명할 뿐만 아니라 역사, 문화적 의미가 있다.'
          },
          {
            vi: 'Người Việt Nam không ai là không biết tới sự tích về Hồ Gươm. Sự tích Hồ Gươm ca ngợi chiến thắng của cuộc khởi nghĩa Lam Sơn và giải thích nguồn gốc tên gọi của Hồ Gươm ngày nay.',
            ko: '베트남 사람이라면 호그엄 전설을 모르는 사람이 없다. 호그엄 전설은 람선 봉기의 승리를 칭송하며 오늘날 호그엄이라는 이름의 유래를 설명하고 있다.'
          },
          {
            vi: 'Nhờ nhận được gươm thần mà Lê Lợi đã lãnh đạo khởi nghĩa Lam Sơn đánh thắng quân Minh. Sau khi giành được thắng lợi, Lê Lợi lên làm vua để trị vì và thống nhất đất nước.',
            ko: '신검을 받은 덕분에 레러이는 람선 봉기를 지도하여 명나라 군을 물리쳤다. 승리를 거둔 후에 레러이는 나라를 다스리고 통일시키기 위해 왕이 되었다.'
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
            vi: 'Ngày xưa, trong một gia đình nọ có hai anh em. Người anh thì tham lam còn người em thì hiền lành.',
            ko: '옛날 어느 집에 형제가 있었습니다. 형은 욕심이 많고 동생은 착했습니다.'
          },
          {
            vi: 'Sau khi cha mẹ qua đời, người anh chiếm hết gia sản, chỉ cho người em một túp lều và một cây khế.',
            ko: '부모님이 돌아가신 후에 형은 모든 가산을 차지했고 동생에게는 단지 오두막과 케나무만을 주었습니다.'
          },
          {
            vi: 'Chim đưa người em ra đảo lấy vàng. Nhờ đó người em trở nên giàu có.',
            ko: '새는 동생을 섬으로 데려가서 금을 얻을 수 있게 했습니다. 그 덕분에 동생은 부자가 되었습니다.'
          },
          {
            vi: 'Nhưng vì tham lam, người anh đã may túi to gấp 4 lần lời chim dặn rồi bỏ vàng vào đó. Kết cục chim đã đánh rơi anh ta xuống biển.',
            ko: '하지만 욕심 때문에 형은 새가 말한 것보다 4배나 큰 주머니를 만들어서 거기에 금을 넣었습니다. 결국, 새는 형을 바다에 빠뜨리고 말았습니다.'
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
            vi: 'Huyết áp ổn định. Chỉ số BMI cũng tốt. Anh sẽ cần làm thêm một vài xét nghiệm nữa.',
            ko: '혈압이 안정적이고 BMI 지수도 좋네요. 몇 가지 검사가 더 필요합니다.'
          },
          {
            vi: 'Anh cần phải xét nghiệm máu, xét nghiệm nước tiểu và chụp X-quang.',
            ko: '혈액 검사, 소변 검사를 해야 하고 엑스레이를 찍어야 합니다.'
          },
          {
            vi: 'Sẽ cần khoảng 3 tiếng để khám tất cả các hạng mục.',
            ko: '모든 항목을 검사하려면 3시간쯤 걸립니다.'
          }
        ]
      },
      {
        id: '7-2',
        title: 'Phiên dịch 2: Mua thuốc theo đơn tại hiệu thuốc',
        isInterpretation: true,
        note: 'N + 대로 / A/V-(으)ㄴ/는 대로 | 처방전이 필요한 약',
        items: [
          {
            vi: 'Xin chào, tôi cần mua thuốc theo đơn này.',
            ko: '안녕하세요, 이 처방전대로 약을 사려고 하는데요.'
          },
          {
            vi: 'Vâng, đúng rồi. Tôi bị mẩn ngứa da mặt nên bác sĩ đã kê đơn như vậy.',
            ko: '네, 맞습니다. 얼굴에 두드러기가 나서 의사 선생님께서 처방해 주셨습니다.'
          },
          {
            vi: 'Tôi muốn mua thêm thuốc đau đầu và thuốc hạ sốt.',
            ko: '두통약과 해열제를 사고 싶은데요.'
          },
          {
            vi: 'Với thuốc đau đầu, anh phải uống sau ăn nhé.',
            ko: '두통약은 식사 후 복용하셔야 합니다.'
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
            vi: 'Đề tài phong phú, chất liệu gần gũi với đời sống, dàn diễn viên ngoại hình đẹp và diễn xuất tốt là những yếu tố hấp dẫn của phim truyền hình Việt Nam hiện nay.',
            ko: '풍부한 주제, 생활과 밀접한 소재, 아름다운 외모의 배우들, 그리고 훌륭한 연기는 현재 베트남 드라마의 매력적인 요소들이다.'
          },
          {
            vi: 'Đài truyền hình còn dành những khung giờ vàng 20h, 21h hàng ngày trên các kênh vàng VTV1, VTV3 để chiếu phim Việt Nam.',
            ko: '방송국은 매일 20시, 21시 골든 아워에 VTV1, VTV3 골든 채널에서 베트남 드라마를 상영한다.'
          },
          {
            vi: 'Hiện nay, dòng phim tình cảm dành cho giới trẻ và dòng phim gia đình đang là thế mạnh của phim truyền hình Việt Nam.',
            ko: '요즘 젊은이들을 위한 로맨스 시리즈와 가족 시리즈는 베트남의 강점이다.'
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
            vi: 'Xin chào chị, cảm ơn chị đã nhận lời phỏng vấn của đài chúng tôi.',
            ko: '안녕하세요, 저희 인터뷰에 응해 주셔서 감사합니다.'
          },
          {
            vi: 'Người Sài Gòn là bộ phim Việt Nam duy nhất được giải tại Liên hoan phim lần này.',
            ko: '사이공 사람은 이 영화제에서 수상한 유일한 베트남 영화입니다.'
          },
          {
            vi: 'Tổng số áo dài sử dụng trong phim lên tới 100 chiếc.',
            ko: '영화에서 사용된 아오자이는 총 100벌 정도 돼요.'
          },
          {
            vi: 'Bộ phim dự kiến sẽ được công chiếu tại Hàn Quốc từ tháng sau.',
            ko: '영화는 다음 달부터 한국에서 상영될 예정이에요.'
          }
        ]
      },
      {
        id: '10-2',
        title: 'Phiên dịch 2: Phỏng vấn về TV Game Show',
        isInterpretation: true,
        note: '을/를 대표하여: thay mặt cho...',
        items: [
          {
            vi: 'Xin thay mặt Đài truyền hình KBC, cảm ơn ông đã nhận lời phỏng vấn.',
            ko: 'KBC 방송을 대표해 인터뷰에 응해 주셔서 감사합니다.'
          },
          {
            vi: 'Chủ đề rất đa dạng hướng đến nhiều đối tượng: thể thao, kiến thức, văn hóa và âm nhạc.',
            ko: '주제는 아주 다양하고 많은 시청자를 대상으로 합니다. 스포츠, 지식 탐구, 문화 및 음악 등이 있습니다.'
          },
          {
            vi: 'Chúng tôi dự định phối hợp với KBC đồng sản xuất một chương trình mới về K-POP trong năm sau.',
            ko: '내년에는 KBC와 협업하여 K-POP에 관한 새로운 프로그램을 공동 제작할 계획입니다.'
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
            vi: 'Tôi đã có 1 năm làm kế toán trưởng ở 1 công ty thương mại. Trước đó, tôi đã có 2 năm làm nhân viên thu ngân, kế toán.',
            ko: '저는 1년 동안 무역 회사에서 경리 부장으로 일했습니다. 그전에는 2년을 일반 경리와 회계사로 일했습니다.'
          },
          {
            vi: 'Hiện nay có nhiều công ty Hàn Quốc vào Việt Nam đầu tư. Tôi muốn xin việc ở công ty Hàn Quốc nên đã đi học tiếng Hàn.',
            ko: '현재 많은 한국 기업이 베트남에 투자하고 있습니다. 저는 한국 회사에 지원하고 싶어서 한국어를 공부했습니다.'
          },
          {
            vi: 'Vì tôi muốn gắn bó với công ty lâu dài. Tôi sẽ cố gắng để sử dụng thành thạo tiếng Hàn trong giao tiếp và phục vụ công việc.',
            ko: '회사에서 오래 일하고 싶기 때문입니다. 저는 의사소통을 할 때나 업무를 수행할 때 한국어를 유창하게 사용할 수 있도록 노력하겠습니다.'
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

// Tạo URL Google Translate TTS qua API proxy trên Vercel
function getTTSUrl(text, lang) {
  const safeText = (text || '').slice(0, 180);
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
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
