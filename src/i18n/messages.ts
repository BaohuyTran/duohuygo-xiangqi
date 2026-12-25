// The single source of all user-visible text, in English and Vietnamese side by side.
// Lesson JSON (src/content/lessons/) refers to these keys; the content validator checks they exist.
// Placeholders like {n} are filled in by t().

export const LANGUAGES = ['en', 'vi'] as const;
export type Language = (typeof LANGUAGES)[number];

type Entry = Record<Language, string>;

export const messages = {
  // ---------- App / home ----------
  'app.title': { en: 'DuoHuyGo Xiangqi', vi: 'DuoHuyGo Cờ Tướng' },
  'app.tagline': { en: 'Learn Chinese chess, one step at a time', vi: 'Học cờ tướng từng bước một' },
  'lang.label': { en: 'Language', vi: 'Ngôn ngữ' },
  'lang.en': { en: 'English', vi: 'Tiếng Anh' },
  'lang.vi': { en: 'Vietnamese', vi: 'Tiếng Việt' },
  'sound.turnOff': { en: 'Turn sound off', vi: 'Tắt âm thanh' },
  'sound.turnOn': { en: 'Turn sound on', vi: 'Bật âm thanh' },
  'home.unit': { en: 'Unit {n}', vi: 'Chương {n}' },
  'home.progress': { en: '{done} of {total} lessons complete', vi: 'Đã xong {done}/{total} bài' },
  'home.lessonState.locked': { en: 'locked', vi: 'chưa mở' },
  'home.lessonState.available': { en: 'start', vi: 'bắt đầu' },
  'home.lessonState.completed': { en: 'completed', vi: 'đã hoàn thành' },
  'home.start': { en: 'Start', vi: 'Bắt đầu' },
  'home.reset': { en: 'Reset progress', vi: 'Xóa tiến độ' },
  'home.resetConfirm': { en: 'Reset all lesson progress?', vi: 'Xóa toàn bộ tiến độ học?' },
  'track.basics.title': { en: 'Basics', vi: 'Cơ bản' },
  'track.basics.desc': { en: 'The board, every piece, check and checkmate.', vi: 'Bàn cờ, cách đi của từng quân, chiếu và chiếu bí.' },
  'track.intermediate.title': { en: 'Intermediate', vi: 'Trung cấp' },
  'track.intermediate.desc': {
    en: 'Classic mating patterns, tactics and combinations. Open from the start.',
    vi: 'Các thế sát cục kinh điển, chiến thuật và đòn phối hợp. Mở sẵn từ đầu.',
  },
  'track.advanced.title': { en: 'Advanced', vi: 'Nâng cao' },
  'track.advanced.desc': {
    en: 'Discovered attacks, decoys, mate in 3 and stopping a mate in 2.',
    vi: 'Đòn chiếu mở, đòn dụ, chiếu bí sau 3 nước và chặn đòn chiếu bí sau 2 nước.',
  },
  'track.expert.title': { en: 'Expert', vi: 'Chuyên gia' },
  'track.expert.desc': {
    en: 'Quiet moves, mate in 4 and only-move defence.',
    vi: 'Nước êm, chiếu bí sau 4 nước và phòng thủ bằng nước duy nhất.',
  },
  'track.master.title': { en: 'Master', vi: 'Kiện tướng' },
  'track.master.desc': {
    en: 'Full, realistic positions: long combinations and defending against mate in 3.',
    vi: 'Thế cờ đầy đủ như ván thật: đòn phối hợp dài và phòng thủ trước đòn chiếu bí sau 3 nước.',
  },
  // Home "jump to this level" banner, one pair per track after basics (see jumpBannerTrack).
  'track.intermediate.jumpTitle': { en: 'Already know the rules?', vi: 'Đã biết luật chơi?' },
  'track.intermediate.jumpBody': { en: 'Jump to the Intermediate course.', vi: 'Chuyển tới khóa Trung cấp.' },
  'track.advanced.jumpTitle': { en: 'Ready for more?', vi: 'Sẵn sàng thử thách hơn?' },
  'track.advanced.jumpBody': { en: 'Jump to the Advanced course.', vi: 'Chuyển tới khóa Nâng cao.' },
  'track.expert.jumpTitle': { en: 'Strong player already?', vi: 'Bạn đã chơi tốt?' },
  'track.expert.jumpBody': { en: 'Jump to the Expert course.', vi: 'Chuyển tới khóa Chuyên gia.' },
  'track.master.jumpTitle': { en: 'Looking for a real challenge?', vi: 'Muốn thử thách thật sự?' },
  'track.master.jumpBody': { en: 'Jump to the Master course.', vi: 'Chuyển tới khóa Kiện tướng.' },
  'jump.here': { en: 'Jump here', vi: 'Nhảy tới đây' },
  'jump.dialog.title': { en: 'Jump to “{lesson}”?', vi: 'Nhảy tới “{lesson}”?' },
  'jump.dialog.body': {
    en: 'Pass a short test ({questions} exercises) to unlock it. Lessons skipped: {skipped}. You have {lives} lives in the test; your hearts are not used.',
    vi: 'Vượt qua bài kiểm tra ngắn ({questions} câu) để mở bài này. Số bài được bỏ qua: {skipped}. Bạn có {lives} mạng trong bài kiểm tra; tim của bạn không bị trừ.',
  },
  'jump.start': { en: 'Start the test', vi: 'Bắt đầu kiểm tra' },
  'jump.cancel': { en: 'Not now', vi: 'Để sau' },
  'jump.title': { en: 'Jump-ahead test', vi: 'Bài kiểm tra nhảy cóc' },
  'jump.seeResult': { en: 'See result', vi: 'Xem kết quả' },
  'jump.failed.title': { en: 'Not this time', vi: 'Lần này chưa được' },
  'jump.failed.body': {
    en: 'You ran out of lives. Learn the lessons one by one, or try the test again later.',
    vi: 'Bạn đã hết mạng. Hãy học lần lượt từng bài, hoặc thử lại bài kiểm tra sau.',
  },
  'jump.back': { en: 'Back to lessons', vi: 'Quay lại bài học' },
  'jump.passed.title': { en: 'You skipped ahead!', vi: 'Bạn đã nhảy cóc thành công!' },
  'jump.passed.body': {
    en: '{correct} of {total} right on the first try. The lessons you skipped are marked complete.',
    vi: 'Đúng {correct}/{total} câu ngay lần đầu. Các bài bạn bỏ qua đã được đánh dấu hoàn thành.',
  },
  'assess.placement.strand.RS': { en: 'Rules and safety: {percent}%', vi: 'Luật và an toàn: {percent}%' },
  'assess.placement.strandLow.RS': { en: 'Rules and safety: {percent}% (below the minimum)', vi: 'Luật và an toàn: {percent}% (dưới mức tối thiểu)' },
  'assess.placement.strand.TC': { en: 'Tactics and calculation: {percent}%', vi: 'Chiến thuật và tính toán: {percent}%' },
  'assess.placement.strandLow.TC': { en: 'Tactics and calculation: {percent}% (below the minimum)', vi: 'Chiến thuật và tính toán: {percent}% (dưới mức tối thiểu)' },
  'assess.placement.strand.OD': { en: 'Openings and development: {percent}%', vi: 'Khai cuộc và ra quân: {percent}%' },
  'assess.placement.strandLow.OD': { en: 'Openings and development: {percent}% (below the minimum)', vi: 'Khai cuộc và ra quân: {percent}% (dưới mức tối thiểu)' },
  'assess.placement.strand.PA': { en: 'Positional play and attack: {percent}%', vi: 'Thế cờ, kế hoạch và tấn công: {percent}%' },
  'assess.placement.strandLow.PA': { en: 'Positional play and attack: {percent}% (below the minimum)', vi: 'Thế cờ, kế hoạch và tấn công: {percent}% (dưới mức tối thiểu)' },
  'assess.placement.strand.DE': { en: 'Defence and endgames: {percent}%', vi: 'Phòng thủ và tàn cuộc: {percent}%' },
  'assess.placement.strandLow.DE': { en: 'Defence and endgames: {percent}% (below the minimum)', vi: 'Phòng thủ và tàn cuộc: {percent}% (dưới mức tối thiểu)' },
  'unit.status.completed': { en: '{done} of {total} lessons completed', vi: 'Đã hoàn thành {done}/{total} bài' },
  'unit.status.notMastered': { en: 'Mastery: not mastered yet', vi: 'Thành thạo: chưa đạt' },
  'unit.status.notAssessed': { en: 'Mastery: not assessed yet', vi: 'Thành thạo: chưa được đánh giá' },
  'unit.status.mastered.check': { en: 'Mastered (unit check)', vi: 'Đã thành thạo (kiểm tra chương)' },
  'unit.status.mastered.placement': { en: 'Mastered (placement test)', vi: 'Đã thành thạo (bài xếp lớp)' },
  'unit.status.mastered.exam': { en: 'Mastered (level exam)', vi: 'Đã thành thạo (bài thi cấp độ)' },
  'unit.status.applied.n/a': { en: 'Applied in play: —', vi: 'Vận dụng khi chơi: —' },
  'unit.status.applied.none': { en: 'Applied in play: not yet', vi: 'Vận dụng khi chơi: chưa' },
  'unit.status.applied.some': { en: 'Applied in play: {n} of {total} tasks', vi: 'Vận dụng khi chơi: {n}/{total} nhiệm vụ' },
  'unit.status.applied.all': { en: 'Applied in play', vi: 'Đã vận dụng khi chơi' },
  'unit.check.start': { en: 'Unit check', vi: 'Kiểm tra chương' },
  'unit.check.remediation': { en: 'Practise before the retake', vi: 'Luyện tập trước khi làm lại' },
  'unit.check.unavailable': { en: 'Unit check unavailable: not enough new questions yet.', vi: 'Chưa thể kiểm tra chương: chưa đủ câu hỏi mới.' },
  'unit.morePractice': { en: 'More practice', vi: 'Luyện thêm' },
  'level.mastered': { en: 'Level mastered', vi: 'Đã thành thạo cấp độ' },
  'level.notMastered': { en: 'Level not mastered yet', vi: 'Chưa thành thạo cấp độ' },
  'level.applied': { en: 'Level exam passed', vi: 'Đã qua bài thi cấp độ' },
  'level.notApplied': { en: 'Level exam not passed yet', vi: 'Chưa qua bài thi cấp độ' },
  'level.exam.start': { en: 'Level exam', vi: 'Bài thi cấp độ' },
  'placement.banner.body': { en: 'Take a placement test to start at this level. No hints, no hearts used.', vi: 'Làm bài xếp lớp để bắt đầu ở cấp độ này. Không gợi ý, không trừ tim.' },
  'placement.start': { en: 'Take the placement test', vi: 'Làm bài xếp lớp' },
  'placement.tomorrow': { en: 'You already took this test today. Try again tomorrow.', vi: 'Hôm nay bạn đã làm bài này. Hãy thử lại vào ngày mai.' },
  'placement.dialog.body': { en: 'Pass a test of {questions} questions to unlock it (lessons skipped: {skipped}). No hints, no hearts used: each question is answered once. You need 90 out of 100.', vi: 'Vượt qua bài kiểm tra {questions} câu để mở bài này (số bài được bỏ qua: {skipped}). Không gợi ý, không trừ tim: mỗi câu chỉ trả lời một lần. Bạn cần đạt 90/100.' },
  'placement.dialog.bodyPractical': { en: 'Pass a test of {questions} tasks, the last one a game, to unlock it (lessons skipped: {skipped}). No hints, no hearts used: each task is answered once. You need 90 out of 100.', vi: 'Vượt qua bài kiểm tra {questions} nhiệm vụ, nhiệm vụ cuối là một ván cờ, để mở bài này (số bài được bỏ qua: {skipped}). Không gợi ý, không trừ tim: mỗi nhiệm vụ chỉ làm một lần. Bạn cần đạt 90/100.' },
  'placement.master': { en: 'Master lessons open one after another. There is no test to skip lessons inside Master.', vi: 'Các bài Kiện tướng mở lần lượt. Trong cấp Kiện tướng không có bài kiểm tra để bỏ qua bài.' },
  'app.loading': { en: 'Loading the lessons…', vi: 'Đang tải các bài học…' },
  'app.loadFailed': { en: 'The lessons could not be loaded. Check your connection and try again.', vi: 'Không tải được các bài học. Hãy kiểm tra kết nối và thử lại.' },
  'app.retry': { en: 'Try again', vi: 'Thử lại' },
  'placement.closed': { en: 'This level opens when you complete the previous level or pass its placement test.', vi: 'Cấp độ này mở khi bạn hoàn thành cấp độ trước hoặc vượt qua bài xếp lớp.' },
  'placement.unavailable': {
    en: 'There is no test to skip these lessons right now: not enough new questions are left. Work through the lessons, or take the level placement test when the home screen offers it.',
    vi: 'Hiện chưa có bài kiểm tra để bỏ qua các bài này: không còn đủ câu hỏi mới. Hãy học lần lượt các bài, hoặc làm bài xếp lớp của cấp độ khi màn hình chính có đề nghị.',
  },
  'assess.check.title': { en: 'Unit check', vi: 'Kiểm tra chương' },
  'assess.placement.title': { en: 'Placement test', vi: 'Bài xếp lớp' },
  'assess.exam.title': { en: 'Level exam', vi: 'Bài thi cấp độ' },
  'assess.warmup.title': { en: 'Warm-up', vi: 'Khởi động' },
  'assess.intro.body': { en: '{n} questions. No hints and no hearts: answer each question once.', vi: '{n} câu hỏi. Không gợi ý, không trừ tim: mỗi câu chỉ trả lời một lần.' },
  'assess.intro.bodyOneTask': {
    en: '{n} questions, then one practical task. No hints and no hearts: answer each question once and play the task once.',
    vi: '{n} câu hỏi, sau đó là một nhiệm vụ thực hành. Không gợi ý, không trừ tim: mỗi câu chỉ trả lời một lần và nhiệm vụ chỉ làm một lần.',
  },
  'assess.intro.bodyTasks': {
    en: '{n} questions, then {k} practical tasks. No hints and no hearts: answer each question once and play each task once.',
    vi: '{n} câu hỏi, sau đó là {k} nhiệm vụ thực hành. Không gợi ý, không trừ tim: mỗi câu chỉ trả lời một lần và mỗi nhiệm vụ chỉ làm một lần.',
  },
  'assess.intro.bodyOnlyTasks': {
    en: '{k} practical tasks. No hints and no hearts: play each task once.',
    vi: '{k} nhiệm vụ thực hành. Không gợi ý, không trừ tim: mỗi nhiệm vụ chỉ làm một lần.',
  },
  'assess.intro.start': { en: 'Start', vi: 'Bắt đầu' },
  'assess.result.score': { en: 'Score: {score} / 100', vi: 'Điểm: {score}/100' },
  'assess.result.mastered': { en: 'Unit mastered', vi: 'Đã thành thạo chương' },
  'assess.result.notMastered': { en: 'Not mastered yet', vi: 'Chưa thành thạo' },
  'assess.result.need': { en: 'Mastery needs 80 out of 100 and every safety question right.', vi: 'Để thành thạo cần đạt 80/100 và trả lời đúng mọi câu về an toàn.' },
  'assess.result.criticalMissed': { en: 'A safety question was missed.', vi: 'Có một câu về an toàn bị trả lời sai.' },
  'assess.result.incompleteTitle': { en: 'Not assessed', vi: 'Chưa đánh giá được' },
  'assess.result.incomplete': { en: 'Some answers could not be checked on this device. Nothing changed; you can take the check again.', vi: 'Một số câu trả lời không kiểm tra được trên thiết bị này. Không có gì thay đổi; bạn có thể làm lại bài kiểm tra.' },
  'assess.result.revisit': { en: 'Revisit these lessons:', vi: 'Hãy xem lại các bài:' },
  'assess.result.remediation': { en: 'Practise the suggested exercises, then take the check again.', vi: 'Hãy luyện các bài tập được gợi ý, rồi làm lại bài kiểm tra.' },
  'assess.remediation.title': { en: 'Practice before the retake', vi: 'Luyện tập trước khi làm lại' },
  'assess.placement.total': { en: 'Total: {total} / 100 (pass: 90)', vi: 'Tổng điểm: {total}/100 (cần 90)' },
  'assess.placement.practicalOk': { en: 'Game task: {score} / 100', vi: 'Nhiệm vụ ván cờ: {score}/100' },
  'assess.placement.practicalLow': { en: 'Game task: {score} / 100 (needs 75)', vi: 'Nhiệm vụ ván cờ: {score}/100 (cần 75)' },
  'assess.placement.passed': { en: 'Placement passed', vi: 'Đã qua bài xếp lớp' },
  'assess.placement.failed': { en: 'Not this time', vi: 'Lần này chưa được' },
  'assess.placement.stoppedEarly': { en: 'The test stopped early: passing was no longer possible.', vi: 'Bài kiểm tra dừng sớm: không còn khả năng đạt.' },
  'assess.placement.weakest': { en: 'Start with this unit:', vi: 'Hãy bắt đầu với chương này:' },
  'assess.placement.covered': { en: 'Mastered by placement:', vi: 'Đã thành thạo nhờ bài xếp lớp:' },
  'assess.placement.notCovered': { en: 'Completed, unit check still open:', vi: 'Đã hoàn thành, còn bài kiểm tra chương:' },
  'assess.placement.couldNotAssessTitle': { en: 'Could not be assessed', vi: 'Không đánh giá được' },
  'assess.placement.couldNotAssess': { en: 'This could not be assessed on this device. Nothing changed, and you can try again.', vi: 'Không thể đánh giá trên thiết bị này. Không có gì thay đổi, và bạn có thể thử lại.' },
  'assess.exam.passed': { en: 'Level exam passed', vi: 'Đã qua bài thi cấp độ' },
  'assess.exam.passedBody': { en: 'The level is marked as applied in play.', vi: 'Cấp độ được ghi nhận là đã vận dụng khi chơi.' },
  'assess.exam.failed': { en: 'Not this time', vi: 'Lần này chưa được' },
  'assess.exam.failedBody': { en: '{n} task(s) below the pass mark. You can take the exam again.', vi: '{n} nhiệm vụ chưa đạt. Bạn có thể thi lại.' },
  'assess.warmup.done': { en: 'Warm-up finished', vi: 'Đã khởi động xong' },
  'assess.warmup.allGood': { en: 'All good. Carry on where you left off.', vi: 'Tốt lắm. Hãy tiếp tục từ chỗ bạn đã dừng.' },
  'assess.warmup.suggest': { en: 'You might revisit:', vi: 'Bạn có thể xem lại:' },
  // Texts of the frozen retired lessons u1l1–u1l3 (src/content/retired-legacy, test fixtures of the legacy player).
  'u1l1.e2': {
    en: 'The river splits the board in half. The highlighted five rows are Red’s side.',
    vi: 'Con sông chia đôi bàn cờ. Năm hàng được tô sáng là phần sân của bên Đỏ.',
  },
  'u1l2.e1': {
    en: 'The General (帥) moves one point up, down, left or right. Never diagonally.',
    vi: 'Tướng (帥) đi một điểm lên, xuống, sang trái hoặc phải. Không bao giờ đi chéo.',
  },
  'u1l2.e3': {
    en: 'Pieces capture by moving onto an enemy piece. The General captures the same way it moves.',
    vi: 'Quân cờ ăn quân bằng cách đi vào điểm có quân đối phương. Tướng ăn quân giống như cách nó đi.',
  },
  'u1l2.e4': { en: 'Capture the black Soldier with your General.', vi: 'Dùng Tướng ăn quân Tốt đen.' },
  'u1l2.e5': {
    en: 'Never move the General onto a point an enemy attacks. Here the black Chariot controls a whole line.',
    vi: 'Không bao giờ đưa Tướng vào điểm bị đối phương tấn công. Ở đây Xe đen khống chế cả một đường.',
  },
  'u1l2.e6': {
    en: 'Your General is attacked by a Chariot. Move it to the only safe point.',
    vi: 'Tướng của bạn bị Xe tấn công. Hãy đưa Tướng tới điểm an toàn duy nhất.',
  },
  'u1l3.e1': {
    en: 'The Advisor (仕) moves one point diagonally and never leaves the palace.',
    vi: 'Sĩ (仕) đi chéo một điểm và không bao giờ ra khỏi cung.',
  },
  'u1l3.e2': { en: 'Tap every point the Advisor can move to.', vi: 'Chạm vào mọi điểm Sĩ có thể đi tới.' },
  'u1l3.e3': {
    en: 'The Elephant (相) moves exactly two points diagonally, across the corner of a square.',
    vi: 'Tượng (相) đi chéo đúng hai điểm, theo đường chéo của một ô vuông lớn.',
  },
  'u1l3.e4': { en: 'Tap every point the Elephant can move to.', vi: 'Chạm vào mọi điểm Tượng có thể đi tới.' },
  'u1l3.e5': {
    en: 'The point in the middle of an Elephant move is its “eye”. If any piece stands there, that move is blocked.',
    vi: 'Điểm ở giữa đường đi của Tượng gọi là “mắt Tượng”. Nếu có quân nào đứng ở đó, Tượng không đi được hướng đó (cản mắt Tượng).',
  },
  'u1l3.e6': {
    en: 'Two eyes are blocked. Tap every point the Elephant can still reach.',
    vi: 'Hai mắt Tượng bị cản. Chạm vào mọi điểm Tượng vẫn đi tới được.',
  },
  // Retired legacy units u1–u4 (REL-1): kept only for the frozen test fixtures src/content/retired-legacy/.
  'u2l2.e1': {
    en: 'The Horse (傌) moves one point straight, then one point diagonally outward: an L shape.',
    vi: 'Mã (傌) đi thẳng một điểm rồi chéo ra ngoài một điểm, tạo thành hình chữ L (Mã đi chữ nhật).',
  },
  'u2l2.e2': { en: 'Tap every point the Horse can move to.', vi: 'Chạm vào mọi điểm Mã có thể đi tới.' },
  'u2l2.e3': {
    en: 'The first, straight step is the Horse’s “leg”. If any piece stands there, the Horse can’t go that way. Here your Soldier blocks two moves.',
    vi: 'Bước đi thẳng đầu tiên là “chân Mã”. Nếu có quân đứng ở đó, Mã không đi được hướng ấy (bị cản chân). Ở đây Tốt của bạn cản hai nước.',
  },
  'u2l2.e4': {
    en: 'Two legs are blocked. Tap every point the Horse can still reach.',
    vi: 'Hai chân Mã bị cản. Chạm vào mọi điểm Mã vẫn đi tới được.',
  },
  'u2l2.e5': {
    en: 'Win the biggest piece you can. Watch out for blocked legs!',
    vi: 'Hãy ăn quân lớn nhất có thể. Cẩn thận chân Mã bị cản!',
  },
  'u2l2.title': { en: 'The Horse', vi: 'Quân Mã' },
  'u3l1.title': { en: 'The Cannon', vi: 'Quân Pháo' },
  'u3l2.e1': {
    en: 'The Soldier (兵) moves one point forward. Before crossing the river, that is its only move.',
    vi: 'Tốt (兵) đi tiến một điểm. Khi chưa qua sông, đó là nước đi duy nhất của nó.',
  },
  'u3l2.e2': {
    en: 'Once across the river, the Soldier may also step left or right. It never moves backward.',
    vi: 'Khi đã qua sông, Tốt được đi ngang sang trái hoặc phải. Tốt không bao giờ đi lùi.',
  },
  'u3l2.e4': {
    en: 'Your Soldier can capture forward or sideways. Win the most valuable piece.',
    vi: 'Tốt có thể ăn tiến hoặc ăn ngang. Hãy ăn quân giá trị nhất.',
  },
  'u3l2.e5': { en: 'Checkmate in one move.', vi: 'Chiếu bí trong một nước.' },
  'u3l2.title': { en: 'The Soldier', vi: 'Quân Tốt' },
  'u4.desc': {
    en: 'Facing Generals, check, and how to win.',
    vi: 'Lộ mặt Tướng, chiếu Tướng và cách giành chiến thắng.',
  },
  'u4.title': { en: 'Check and checkmate', vi: 'Chiếu và chiếu bí' },
  'u4l1.e1': {
    en: 'The two Generals may never face each other on the same line with nothing in between. Moving to the marked point would do that, so it isn’t allowed.',
    vi: 'Hai Tướng không bao giờ được đối mặt trên cùng một đường dọc mà không có quân nào ở giữa (lộ mặt Tướng). Đi tới điểm được đánh dấu sẽ gây ra điều đó nên không được phép.',
  },
  'u4l1.e2': {
    en: 'A piece standing alone between the Generals is pinned: if it moved away, the Generals would face each other. This Horse can’t move at all.',
    vi: 'Quân duy nhất đứng giữa hai Tướng bị ghim: nếu nó đi ra, hai Tướng sẽ đối mặt. Quân Mã này không đi được nước nào.',
  },
  'u4l1.e3': {
    en: 'Your General is in check: the black Chariot attacks it. You must deal with check at once. The dots show the escapes.',
    vi: 'Tướng của bạn đang bị chiếu: Xe đen đang tấn công. Bạn phải xử lý ngay. Các chấm xanh là đường thoát.',
  },
  'u4l1.e4': { en: 'Give check with the Chariot.', vi: 'Dùng Xe chiếu Tướng.' },
  'u4l1.e5': {
    en: 'The black Horse gives check. Make any move that gets your General to safety.',
    vi: 'Mã đen đang chiếu. Hãy đi một nước bất kỳ để Tướng được an toàn.',
  },
  'u4l1.e6': { en: 'You are in check. Capture the attacker!', vi: 'Bạn đang bị chiếu. Hãy ăn quân đang chiếu!' },
  'u4l1.title': { en: 'Check', vi: 'Chiếu Tướng' },
  'u4l2.e1': {
    en: 'Checkmate: the black General is in check and has no legal move to escape. Red wins!',
    vi: 'Chiếu bí: Tướng đen bị chiếu và không còn nước nào để thoát. Bên Đỏ thắng!',
  },
  'u4l2.e2': {
    en: 'Checkmate in one! Your General controls its whole line, so use it.',
    vi: 'Chiếu bí trong một nước! Tướng của bạn khống chế cả đường dọc, hãy tận dụng điều đó.',
  },
  'u4l2.e3': { en: 'Checkmate in one with your two Chariots.', vi: 'Chiếu bí trong một nước bằng hai Xe.' },
  'u4l2.e4': {
    en: 'Checkmate in one with Horse and Cannon, a classic pattern.',
    vi: 'Chiếu bí trong một nước bằng Mã và Pháo (thế Mã hậu Pháo).',
  },
  'u4l2.e5': {
    en: 'In Xiangqi, a side with no legal moves loses, even when it is not in check. Black is to move here and is stuck, so Red wins.',
    vi: 'Trong cờ tướng, bên hết nước đi sẽ thua, kể cả khi không bị chiếu. Ở đây đến lượt Đen nhưng không còn nước đi, nên bên Đỏ thắng.',
  },
  'u4l2.e6': { en: 'Checkmate in one with a Soldier.', vi: 'Chiếu bí trong một nước bằng quân Tốt.' },
  'u4l2.title': { en: 'Checkmate', vi: 'Chiếu bí' },
  'migration.notice': {
    en: 'The Basics course is new. Lessons you finished before still count as completed, but new lessons in between must be done in order, or you can test out of them. Take a unit check to show mastery.',
    vi: 'Khóa Cơ bản đã được làm mới. Các bài bạn đã học trước đây vẫn được tính là đã hoàn thành, nhưng các bài mới xen giữa phải học lần lượt, hoặc bạn có thể làm bài kiểm tra để bỏ qua. Hãy làm bài kiểm tra chương để chứng tỏ bạn đã thành thạo.',
  },
  'migration.dismiss': { en: 'Got it', vi: 'Đã hiểu' },
  'warmup.title': { en: 'Welcome back!', vi: 'Chào mừng bạn trở lại!' },
  'warmup.body': { en: 'A short warm-up with questions from units you mastered. It only suggests what to revisit.', vi: 'Một bài khởi động ngắn với câu hỏi từ các chương bạn đã thành thạo. Bài này chỉ gợi ý nội dung nên xem lại.' },
  'warmup.start': { en: 'Start the warm-up', vi: 'Bắt đầu khởi động' },
  'home.allDone': { en: 'You finished every lesson. Great work!', vi: 'Bạn đã học xong tất cả các bài. Tuyệt vời!' },

  // ---------- Account + sync (only shown when Supabase is configured) ----------
  'account.open': { en: 'Account and sync', vi: 'Tài khoản và đồng bộ' },
  'account.title': { en: 'Account and sync', vi: 'Tài khoản và đồng bộ' },
  'account.close': { en: 'Close', vi: 'Đóng' },
  'account.intro': {
    en: 'Sign in with your email to keep your progress on all your devices. Everything also works without an account.',
    vi: 'Đăng nhập bằng email để giữ tiến độ trên mọi thiết bị. Không có tài khoản bạn vẫn dùng được đầy đủ.',
  },
  'account.email': { en: 'Email', vi: 'Email' },
  'account.sendLink': { en: 'Send magic link', vi: 'Gửi liên kết đăng nhập' },
  'account.sending': { en: 'Sending…', vi: 'Đang gửi…' },
  'account.sendFailed': {
    en: 'Couldn’t send the link. Check the address and your connection, then try again.',
    vi: 'Không gửi được liên kết. Hãy kiểm tra địa chỉ email và kết nối mạng rồi thử lại.',
  },
  'account.linkSent': {
    en: 'Check your inbox: we sent a sign-in link to {email}. Open it on this device.',
    vi: 'Hãy kiểm tra hộp thư: chúng tôi đã gửi liên kết đăng nhập tới {email}. Hãy mở nó trên thiết bị này.',
  },
  'account.useOtherEmail': { en: 'Use a different email', vi: 'Dùng email khác' },
  'account.loading': { en: 'Loading…', vi: 'Đang tải…' },
  'account.signedInAs': { en: 'Signed in as {email}', vi: 'Đã đăng nhập: {email}' },
  'account.logout': { en: 'Log out', vi: 'Đăng xuất' },
  'account.logoutNote': {
    en: 'Logging out keeps your progress on this device.',
    vi: 'Đăng xuất vẫn giữ tiến độ trên thiết bị này.',
  },
  'sync.idle': { en: 'Not synced yet', vi: 'Chưa đồng bộ' },
  'sync.syncing': { en: 'Syncing…', vi: 'Đang đồng bộ…' },
  'sync.synced': { en: 'Progress synced', vi: 'Đã đồng bộ tiến độ' },
  'sync.offline': {
    en: 'Offline. Your progress will sync when you are back online.',
    vi: 'Đang ngoại tuyến. Tiến độ sẽ được đồng bộ khi có mạng trở lại.',
  },
  'sync.error': {
    en: 'Couldn’t sync right now. Your progress is safe on this device.',
    vi: 'Chưa đồng bộ được. Tiến độ của bạn vẫn an toàn trên thiết bị này.',
  },

  // ---------- Lesson player ----------
  'lesson.quit': { en: 'Quit lesson', vi: 'Thoát bài học' },
  'lesson.progress': { en: 'Exercise {n} of {total}', vi: 'Bài tập {n}/{total}' },
  'lesson.continue': { en: 'Continue', vi: 'Tiếp tục' },
  'lesson.check': { en: 'Check', vi: 'Kiểm tra' },
  'lesson.retry': { en: 'Try again', vi: 'Thử lại' },
  'lesson.clear': { en: 'Clear', vi: 'Bỏ chọn' },
  'lesson.selected': { en: '{n} selected', vi: 'Đã chọn {n}' },
  'lesson.threat': { en: 'Your opponent threatens {move}.', vi: 'Đối phương dọa đi {move}.' },
  'lesson.flightPoints': {
    en: 'The board marks where the enemy General can go now ({n} in all).',
    vi: 'Trên bàn cờ có đánh dấu {n} điểm Tướng đối phương có thể đến lúc này.',
  },
  'lesson.flightPoints.none': {
    en: 'The enemy General has no point to go to now.',
    vi: 'Lúc này Tướng đối phương không còn điểm nào có thể đến.',
  },
  'lesson.type.learn': { en: 'New idea', vi: 'Kiến thức mới' },
  'lesson.type.select-squares': { en: 'Tap the points', vi: 'Chạm vào các điểm' },
  'lesson.type.move': { en: 'Make a move', vi: 'Đi một nước' },
  'lesson.type.capture': { en: 'Find the capture', vi: 'Tìm nước ăn quân' },
  'lesson.type.combination': { en: 'Combination', vi: 'Đòn phối hợp' },
  'combination.movesLeft': { en: 'Your move · moves left: {n}', vi: 'Lượt của bạn · còn {n} nước' },
  'combination.opponent': { en: 'Black is answering…', vi: 'Đen đang trả lời…' },
  // Colour-neutral twins of keys whose legacy text names Black (the learner was always Red there); the
  // players use these when they show a Black exercise (curriculum-upgrade S2.3).
  'combination.opponent.neutral': { en: 'Your opponent is answering…', vi: 'Đối phương đang trả lời…' },
  'combination.checking': { en: 'Checking your move…', vi: 'Đang kiểm tra nước đi…' },
  'combination.done': { en: 'Combination complete', vi: 'Hoàn thành đòn phối hợp' },
  'combination.hint': { en: 'Show a hint', vi: 'Xem gợi ý' },
  'combination.hintPiece': { en: 'Move the marked piece.', vi: 'Hãy đi quân được đánh dấu.' },
  'combination.wrong.mate': {
    en: 'That move doesn’t guarantee checkmate within the required number of moves. Try again.',
    vi: 'Nước này không đảm bảo chiếu bí trong số nước yêu cầu trước mọi cách đáp. Hãy thử lại.',
  },
  'combination.wrong.mate.neutral': {
    en: 'That move doesn’t guarantee checkmate within the required number of moves. Try again.',
    vi: 'Nước này không đảm bảo chiếu bí trong số nước yêu cầu trước mọi cách đáp. Hãy thử lại.',
  },
  // A line that ends with "no legal move" (`ending: 'stalemate'`): a win, but no checkmate.
  'combination.wrong.win': {
    en: 'That move doesn’t guarantee a win in the required number of moves. Try again.',
    vi: 'Nước này chưa đảm bảo thắng trong số nước yêu cầu. Hãy thử lại.',
  },
  'combination.wrong.material': {
    en: 'That doesn’t win material against the opponent’s best defence.',
    vi: 'Nước đó không thắng quân trước cách phòng thủ tốt nhất của đối phương.',
  },
  'lesson.tapPiece': { en: 'Tap a piece, then tap where it should go.', vi: 'Chạm vào một quân, rồi chạm vào điểm cần đến.' },
  'feedback.correct': { en: 'Correct!', vi: 'Chính xác!' },
  'feedback.incorrect': { en: 'Not quite', vi: 'Chưa đúng' },
  'feedback.notChecked': { en: 'Not checked', vi: 'Chưa kiểm tra được' },
  'verdict.illegal': { en: 'That piece can’t move there.', vi: 'Quân đó không thể đi tới điểm này.' },
  'verdict.unsafe': {
    en: 'That move would leave your General under attack.',
    vi: 'Nước đi đó khiến Tướng của bạn bị tấn công.',
  },
  'verdict.wrong-piece': { en: 'Move the highlighted piece.', vi: 'Hãy đi quân đang được đánh dấu.' },
  'verdict.wrong-target': {
    en: 'A legal move, but not to the marked point.',
    vi: 'Nước đi hợp lệ, nhưng chưa tới điểm được đánh dấu.',
  },
  'verdict.not-check': { en: 'That move doesn’t give check.', vi: 'Nước đi đó không chiếu Tướng.' },
  'verdict.not-checkmate': {
    en: 'Not checkmate: the opponent’s General can still escape.',
    vi: 'Chưa chiếu bí: Tướng đối phương vẫn còn đường thoát.',
  },
  'verdict.allows-mate': {
    en: 'After that move your opponent can checkmate you. Stop the threat!',
    vi: 'Sau nước đó đối phương có thể chiếu bí bạn. Hãy chặn mối đe dọa!',
  },
  'verdict.not-capture': { en: 'That move doesn’t capture anything.', vi: 'Nước đi đó không ăn quân nào.' },
  'verdict.not-best': {
    en: 'That capture doesn’t win material. Look for a safe or bigger one.',
    vi: 'Nước ăn đó không có lợi. Hãy tìm nước ăn an toàn hoặc ăn được quân lớn hơn.',
  },
  'verdict.selection': {
    en: 'Some points are missing or wrong. Green rings show what you missed, red marks show wrong picks.',
    vi: 'Còn thiếu hoặc chọn sai. Vòng xanh là điểm bị thiếu, dấu đỏ là điểm chọn sai.',
  },
  'verdict.loses-material': {
    en: 'That move lets your opponent win material. Keep your pieces safe.',
    vi: 'Nước đó để đối phương ăn được quân. Hãy giữ an toàn cho các quân của bạn.',
  },
  'verdict.not-checked': {
    en: 'This move could not be checked in time. No heart lost: try another move.',
    vi: 'Chưa kiểm tra kịp nước này. Bạn không bị mất tim: hãy thử nước khác.',
  },
  // ---------- Decisions, choices, feedback and the hint ladder (curriculum upgrade S2.7) ----------
  'lesson.type.decision': { en: 'Choose a move', vi: 'Chọn nước đi' },
  'lesson.type.choice': { en: 'Choose the answer', vi: 'Chọn đáp án' },
  'feedback.label.purpose': { en: 'Why it works:', vi: 'Vì sao hiệu quả:' },
  'feedback.label.keyReply': { en: 'Their best reply:', vi: 'Nước đáp tốt nhất của đối phương:' },
  'feedback.label.tempting': { en: 'Tempting, but:', vi: 'Hấp dẫn, nhưng:' },
  'feedback.label.idea': { en: 'Think about:', vi: 'Hãy nghĩ tới:' },
  'decision.title.sound': { en: 'Good move!', vi: 'Nước đi tốt!' },
  'decision.sound.body': {
    en: 'A good move, though not the idea this lesson is about.',
    vi: 'Một nước đi tốt, dù không phải ý chính của bài này.',
  },
  'decision.title.dubious': { en: 'Safe, but not the idea', vi: 'An toàn, nhưng chưa đúng ý' },
  'decision.dubious.body': {
    en: 'That move doesn’t lose anything, but it doesn’t do what this position needs.',
    vi: 'Nước đó không mất gì, nhưng chưa làm điều thế cờ này cần.',
  },
  'decision.dubious.final': {
    en: 'Not the idea of this position, so no point here. The test moves on.',
    vi: 'Chưa đúng ý của thế cờ này nên không được điểm. Bài kiểm tra tiếp tục.',
  },
  'decision.dubious.retry': { en: 'Try again. No heart lost.', vi: 'Hãy thử lại. Bạn không bị mất tim.' },
  'decision.dubious.accepted': {
    en: 'Accepted, but look for a move that serves the plan next time.',
    vi: 'Chấp nhận được, nhưng lần sau hãy tìm nước phục vụ kế hoạch.',
  },
  'decision.refuting': { en: 'Finding your opponent’s best reply…', vi: 'Đang tìm nước đáp tốt nhất của đối phương…' },
  'decision.refute.mate': {
    en: 'Your opponent answers {move} and forces checkmate.',
    vi: 'Đối phương đáp {move} và có đòn chiếu bí bắt buộc.',
  },
  'decision.refute.material': {
    en: 'Your opponent answers {move} and wins material.',
    vi: 'Đối phương đáp {move} và sẽ ăn được quân.',
  },
  'decision.error.generic': {
    en: 'That move loses material or allows a checkmate.',
    vi: 'Nước đó bị mất quân hoặc để đối phương chiếu bí.',
  },
  'decision.hint.next.idea': { en: 'Show a hint', vi: 'Xem gợi ý' },
  'decision.hint.next.piece': { en: 'Which piece?', vi: 'Quân nào?' },
  'decision.hint.next.move': { en: 'Show the move', vi: 'Xem nước đi' },
  'decision.hint.move': { en: 'One good move: {move}.', vi: 'Một nước tốt: {move}.' },
  'lesson.type.line': { en: 'Play the line', vi: 'Đi theo biến' },
  'line.done': { en: 'Line complete!', vi: 'Hoàn thành biến!' },
  'line.end.tree': {
    en: 'A good move. The lesson’s line does not go further from here, so this exercise ends.',
    vi: 'Một nước tốt. Biến của bài không đi tiếp từ đây, nên bài tập kết thúc.',
  },
  'line.end.cap': { en: 'You played the required moves safely.', vi: 'Bạn đã đi đủ số nước một cách an toàn.' },
  'line.end.goal': { en: 'You reached the goal.', vi: 'Bạn đã đạt mục tiêu.' },
  'line.end.no-move': { en: 'The game cannot go on from here, so this exercise ends.', vi: 'Ván cờ không thể tiếp tục từ đây, nên bài tập kết thúc.' },
  'line.offTree': {
    en: 'Off the lesson’s line · your move · moves left: {n}',
    vi: 'Ngoài biến của bài · lượt của bạn · còn {n} nước',
  },
  'line.partner': {
    en: 'Your opponent is now a training partner with limited depth. It punishes loose pieces and short tactics but does not plan.',
    vi: 'Đối thủ bây giờ là bạn tập có độ sâu giới hạn. Nó trừng phạt quân không được bảo vệ và đòn chiến thuật ngắn, nhưng không lập kế hoạch.',
  },
  'line.mated': { en: 'The game is over', vi: 'Ván cờ đã kết thúc' },
  'line.end.mated': {
    en: 'Your training partner’s move left you without a legal move, so you lost this game. The exercise ends here; look back at your last moves.',
    vi: 'Nước đi của bạn tập khiến bạn không còn nước hợp lệ, nên bạn đã thua ván này. Bài tập kết thúc; hãy xem lại các nước vừa đi.',
  },
  'line.partnerThinking': { en: 'Your training partner is thinking…', vi: 'Bạn tập đang suy nghĩ…' },
  'line.offTree.target': { en: 'Safe, and it serves the plan.', vi: 'An toàn, và phục vụ kế hoạch.' },
  'line.offTree.dubious': {
    en: 'Safe for the next moves, but it does not serve the plan of this lesson.',
    vi: 'An toàn trong vài nước tới, nhưng chưa phục vụ kế hoạch của bài.',
  },
  'line.notChecked': {
    en: 'This move could not be checked in time. It is not one of the plans this lesson covers; no heart lost.',
    vi: 'Chưa kiểm tra kịp nước này. Đây không phải kế hoạch bài này đề cập; bạn không bị mất tim.',
  },
  // ---------- Practical tasks (`play`) and reviews (S2.12; 03-assessment.md §5) ----------
  'lesson.type.play': { en: 'Play it out', vi: 'Chơi ván tập' },
  'lesson.type.review': { en: 'Review a game', vi: 'Xem lại ván cờ' },
  'play.partner.title': { en: 'About your training partner', vi: 'Về bạn tập của bạn' },
  'play.partner.general': {
    en: 'Your opponent is a training partner with limited depth. It punishes loose pieces and short tactics but does not plan.',
    vi: 'Đối thủ là một bạn tập có độ sâu tính toán hạn chế. Nó trừng phạt quân không được bảo vệ và các đòn chiến thuật ngắn, nhưng không lập kế hoạch.',
  },
  'play.partner.scripted': {
    en: 'At first your opponent plays replies prepared by the author. Off the prepared moves another training partner takes over.',
    vi: 'Lúc đầu đối thủ đi các nước đáp do tác giả chuẩn bị sẵn. Ngoài các nước đã chuẩn bị, một bạn tập khác sẽ tiếp tục.',
  },
  'play.partner.bestDefence': {
    en: 'Your opponent defends against every short forced mate it can see and holds out as long as possible.',
    vi: 'Đối thủ chống đỡ mọi đòn chiếu bí ngắn mà nó nhìn thấy và cầm cự lâu nhất có thể.',
  },
  'play.partner.bestDefenceResist': {
    en: 'Your opponent avoids every short forced mate it can see, then plays for the best material balance it can see. It creates no plans of its own.',
    vi: 'Đối thủ tránh mọi đòn chiếu bí ngắn mà nó nhìn thấy, rồi chọn nước có lợi về quân nhất mà nó thấy. Nó không tự lập kế hoạch.',
  },
  'play.partner.forcingAttack': {
    en: 'Your opponent plays a short forced mate or wins material when it sees one. Otherwise another training partner moves.',
    vi: 'Đối thủ sẽ chiếu bí ngắn hoặc ăn quân khi nó thấy cơ hội. Nếu không, một bạn tập khác sẽ đi.',
  },
  'play.partner.safeSparring': {
    en: 'Your opponent avoids losing material in the next few moves and otherwise plays freely. It makes no threats on purpose.',
    vi: 'Đối thủ tránh mất quân trong vài nước tới, ngoài ra đi tự do. Nó không cố ý tạo đe dọa.',
  },
  'play.partner.pressing': {
    en: 'Your opponent looks one move ahead for each side (plus captures) and prefers safe moves that attack your palace and your loose pieces.',
    vi: 'Đối thủ tính trước nước của nó và nước đáp của bạn (cộng các nước ăn quân) và ưu tiên các nước an toàn tấn công cung tướng và quân không được bảo vệ của bạn.',
  },
  'play.partner.restricted': { en: 'Your opponent may only move some of its pieces in this drill.', vi: 'Trong bài tập này, đối thủ chỉ được đi một số quân.' },
  'play.partner.greedy': {
    en: 'Your opponent always captures the most valuable piece it can. Use that to set a trap.',
    vi: 'Đối thủ luôn ăn quân giá trị nhất mà nó ăn được. Hãy lợi dụng điều đó để giăng bẫy.',
  },
  'play.status.loading': { en: 'Getting the board ready…', vi: 'Đang chuẩn bị bàn cờ…' },
  'play.status.yourMove': { en: '{side} to move · move {n} of {cap}', vi: '{side} đi · nước {n}/{cap}' },
  'play.status.yourMoveGame': { en: '{side} to move · move {n}', vi: '{side} đi · nước {n}' },
  'play.status.partner': { en: 'Your training partner is thinking…', vi: 'Bạn tập đang suy nghĩ…' },
  'play.status.checking': { en: 'Checking your move…', vi: 'Đang kiểm tra nước đi của bạn…' },
  'play.status.scoring': { en: 'Checking the game…', vi: 'Đang chấm ván cờ…' },
  'play.resumed': { en: 'Your game was saved; it goes on from here.', vi: 'Ván cờ của bạn đã được lưu; tiếp tục từ đây.' },
  'play.refuse.thirdRepetition': {
    en: 'This move would repeat the position a third time, which training games do not allow. Choose another move.',
    vi: 'Nước này lặp lại thế cờ lần thứ ba, điều không được phép trong ván tập. Hãy chọn nước khác.',
  },
  'play.warn.ownPerpetualCheck': {
    en: 'Repeating this position ends the game: you gave check on every move, so you lose (training rule).',
    vi: 'Lặp lại thế cờ này sẽ kết thúc ván: bạn đã chiếu liên tục nên bị xử thua (luật tập luyện).',
  },
  'play.warn.playAnyway': { en: 'Play it anyway', vi: 'Vẫn đi nước này' },
  'play.warn.chooseAnother': { en: 'Choose another move', vi: 'Chọn nước khác' },
  'play.refuse.ok': { en: 'OK', vi: 'Đồng ý' },
  'play.end.checkmate.win': { en: 'Checkmate! You won the game.', vi: 'Chiếu bí! Bạn đã thắng ván cờ.' },
  'play.end.checkmate.loss': { en: 'You were checkmated.', vi: 'Bạn đã bị chiếu bí.' },
  'play.end.stalemate.win': { en: 'Your opponent has no legal move: you win.', vi: 'Đối phương hết nước đi hợp lệ: bạn thắng.' },
  'play.end.stalemate.loss': { en: 'You have no legal move, which loses in Xiangqi.', vi: 'Bạn hết nước đi hợp lệ, và trong cờ tướng như vậy là thua.' },
  'play.end.perpetualCheck': { en: 'Perpetual check: {side} kept checking and loses (training rule).', vi: 'Chiếu mãi: {side} chiếu liên tục và bị xử thua (luật tập luyện).' },
  'play.end.repetitionDraw': { en: 'The position repeated three times: draw (training rule).', vi: 'Thế cờ lặp lại ba lần: hòa (luật tập luyện).' },
  'play.end.taskCap': { en: 'You played all the moves of this task. Your position is scored now.', vi: 'Bạn đã đi đủ số nước của bài. Thế cờ của bạn được chấm ngay bây giờ.' },
  'play.end.moveCap': { en: 'Move limit reached: the result is decided by material (training result).', vi: 'Đã đến giới hạn số nước: kết quả được tính theo quân (kết quả tập luyện).' },
  'play.end.noCapture': { en: '30 moves without a capture: the result is decided by material (training result).', vi: '30 nước không ăn quân: kết quả được tính theo quân (kết quả tập luyện).' },
  'play.end.trainingWin': { en: '{side} wins on material (training result).', vi: '{side} thắng theo quân (kết quả tập luyện).' },
  'play.end.trainingDraw': { en: 'Training draw.', vi: 'Hòa (kết quả tập luyện).' },
  'play.end.treeEnd': {
    en: 'The prepared part of this task is over and your training partner has no forcing move left: your position is scored now.',
    vi: 'Phần chuẩn bị của bài đã hết và bạn tập không còn nước ép buộc: thế cờ của bạn được chấm ngay bây giờ.',
  },
  'play.end.leaf': { en: 'The prepared part of this task ends here: your position is scored now.', vi: 'Phần chuẩn bị của bài kết thúc tại đây: thế cờ của bạn được chấm ngay bây giờ.' },
  'play.end.over': { en: 'The task is over.', vi: 'Bài đã kết thúc.' },
  'play.newGame': { en: 'New game', vi: 'Ván mới' },
  'play.end.partnerNone': { en: 'Your training partner has no move to play, so the task ends here.', vi: 'Bạn tập không còn nước để đi, nên bài kết thúc tại đây.' },
  'play.result.pass': { en: 'Task passed!', vi: 'Đạt yêu cầu!' },
  'play.result.fail': { en: 'Not passed this time', vi: 'Lần này chưa đạt' },
  'play.result.voidedTitle': { en: 'Not assessed', vi: 'Chưa đánh giá được' },
  'play.result.score': { en: 'Score {score} of 100 (pass mark {pass}).', vi: 'Điểm {score}/100 (cần {pass} để đạt).' },
  'play.result.R0': { en: 'Material kept', vi: 'Giữ quân' },
  'play.result.R1': { en: 'Safety', vi: 'An toàn' },
  'play.result.R2': { en: 'Development', vi: 'Ra quân' },
  'play.result.R3': { en: 'Plan', vi: 'Kế hoạch' },
  'play.result.R4': { en: 'Converting the advantage', vi: 'Chuyển hóa ưu thế' },
  'play.result.R5': { en: 'Holding', vi: 'Giữ thế' },
  'play.result.R6': { en: 'Opening line', vi: 'Biến khai cuộc' },
  'play.result.LS': { en: 'Moves that followed the plan', vi: 'Số nước theo kế hoạch' },
  'play.result.term': { en: '{name}: {value}', vi: '{name}: {value}' },
  'play.result.gate': {
    en: 'Fewer than two thirds of your counted moves followed the plan, so the task is not passed.',
    vi: 'Chưa tới hai phần ba số nước được tính theo kế hoạch, nên bài chưa đạt.',
  },
  'play.result.critical.mated': { en: 'You lost the game.', vi: 'Bạn đã thua ván cờ.' },
  'play.result.critical.perpetual-check': { en: 'You lost by perpetual check.', vi: 'Bạn bị xử thua vì chiếu mãi.' },
  'play.result.critical.final-mate-threat': {
    en: 'At the end your opponent could still force mate.',
    vi: 'Cuối ván đối phương vẫn có thể ép chiếu bí.',
  },
  'play.result.critical.safety-gate': { en: 'You allowed a serious loss in a task that must be played safely.', vi: 'Bạn để mất quân nặng trong bài yêu cầu đi an toàn.' },
  'play.result.fallback': {
    en: 'Scored with the cautious rules while the stronger training partner is still being checked.',
    vi: 'Được chấm theo quy tắc thận trọng trong khi bạn tập mạnh hơn còn đang được kiểm tra.',
  },
  'play.run.voided': {
    en: 'This run could not be assessed on this device. Try again with a new game.',
    vi: 'Lượt chơi này không thể đánh giá trên thiết bị này. Hãy thử lại với ván mới.',
  },
  'play.run.voidedWindow': {
    en: 'Too few of your moves could be counted for the plan, so this run is not assessed. Try again with a new game.',
    vi: 'Quá ít nước đi được tính theo kế hoạch, nên lượt này không được đánh giá. Hãy thử lại với ván mới.',
  },
  'review.step.mark': { en: 'Step through the game and tap the move where it turned.', vi: 'Xem lại ván cờ và chạm vào nước đi làm ván cờ thay đổi.' },
  'review.step.better': { en: 'Now play a better move in this position.', vi: 'Giờ hãy đi một nước tốt hơn ở thế cờ này.' },
  'review.step.reason': { en: 'What was wrong with the game move?', vi: 'Nước đi trong ván sai ở đâu?' },
  'review.moves': { en: 'Moves of the game', vi: 'Các nước của ván cờ' },
  'review.move': { en: 'Move {n}: {move}', vi: 'Nước {n}: {move}' },
  'review.yours': { en: '(yours)', vi: '(của bạn)' },
  'review.mark': { en: 'This move was the turning point', vi: 'Đây là nước bước ngoặt' },
  'review.prev': { en: 'Previous move', vi: 'Nước trước' },
  'review.next': { en: 'Next move', vi: 'Nước sau' },
  'review.reason.allowed-loss': { en: 'It let the opponent win material', vi: 'Nó để đối phương ăn quân' },
  'review.reason.missed-gain': { en: 'It missed a chance to win material', vi: 'Nó bỏ lỡ cơ hội ăn quân' },
  'review.reason.missed-mate': { en: 'It missed a checkmate', vi: 'Nó bỏ lỡ nước chiếu bí' },
  'review.reason.allowed-mate': { en: 'It allowed a checkmate', vi: 'Nó để đối phương chiếu bí' },
  'review.confirm': { en: 'Confirm', vi: 'Xác nhận' },
  'review.result.turningPoint': { en: 'Turning point: {ok}', vi: 'Nước bước ngoặt: {ok}' },
  'review.result.better': { en: 'Better move: {ok}', vi: 'Nước tốt hơn: {ok}' },
  'review.result.reason': { en: 'Reason: {ok}', vi: 'Lý do: {ok}' },
  'review.result.yes': { en: 'yes', vi: 'đúng' },
  'review.result.no': { en: 'no', vi: 'chưa đúng' },
  'review.result.answer': { en: 'The turning point was move {n}: {move}.', vi: 'Nước bước ngoặt là nước {n}: {move}.' },
  'picker.title': { en: 'Enter the move with the keyboard', vi: 'Nhập nước đi bằng bàn phím' },
  'picker.piece': { en: 'Piece', vi: 'Quân' },
  'picker.target': { en: 'Move to', vi: 'Đi đến' },
  'picker.choosePiece': { en: 'Choose a piece', vi: 'Chọn một quân' },
  'picker.chooseTarget': { en: 'Choose a point', vi: 'Chọn một điểm' },
  'picker.play': { en: 'Play move', vi: 'Đi nước này' },
  'choice.pickOne': { en: 'Choose one answer.', vi: 'Chọn một đáp án.' },
  'choice.pickAll': { en: 'Choose every correct answer.', vi: 'Chọn tất cả các đáp án đúng.' },
  'choice.keys': { en: '(Keys 1–{n} also work.)', vi: '(Có thể dùng phím 1–{n}.)' },
  'choice.label.right': { en: 'Right:', vi: 'Đúng:' },
  'choice.label.wrong': { en: 'Not this one:', vi: 'Chưa đúng:' },
  'choice.wrong': { en: 'Read the note under your answer, then try again.', vi: 'Hãy đọc ghi chú dưới đáp án của bạn rồi thử lại.' },
  'choice.missedSome': {
    en: 'Some correct answers are still missing. Read the notes, then try again.',
    vi: 'Vẫn còn đáp án đúng chưa chọn. Hãy đọc ghi chú rồi thử lại.',
  },
  'done.title': { en: 'Lesson complete!', vi: 'Hoàn thành bài học!' },
  'done.stats': {
    en: '{correct} of {total} exercises right on the first try',
    vi: 'Làm đúng ngay lần đầu {correct}/{total} bài tập',
  },

  // ---------- Board accessibility ----------
  'board.label': { en: 'Xiangqi board', vi: 'Bàn cờ tướng' },
  'board.labelBlack': { en: 'Xiangqi board, Black at the bottom', vi: 'Bàn cờ tướng, bên Đen ở phía dưới' },
  'side.toMove': { en: '{side} to move', vi: '{side} đi' },
  'board.empty': { en: 'empty point', vi: 'điểm trống' },
  'board.legal': { en: 'legal move', vi: 'nước đi hợp lệ' },
  'board.picked': { en: 'selected', vi: 'đã chọn' },
  'board.target': { en: 'target', vi: 'mục tiêu' },
  'color.red': { en: 'Red', vi: 'Đỏ' },
  'color.black': { en: 'Black', vi: 'Đen' },
  'piece.general': { en: 'General', vi: 'Tướng' },
  'piece.advisor': { en: 'Advisor', vi: 'Sĩ' },
  'piece.elephant': { en: 'Elephant', vi: 'Tượng' },
  'piece.horse': { en: 'Horse', vi: 'Mã' },
  'piece.chariot': { en: 'Chariot', vi: 'Xe' },
  'piece.cannon': { en: 'Cannon', vi: 'Pháo' },
  'piece.soldier': { en: 'Soldier', vi: 'Tốt' },

  // ---------- Navigation ----------
  'nav.label': { en: 'Main sections', vi: 'Mục chính' },
  'nav.lessons': { en: 'Lessons', vi: 'Bài học' },
  'nav.puzzles': { en: 'Puzzles', vi: 'Câu đố' },

  // ---------- XP, hearts, daily goal, streak ----------
  'stats.label': { en: 'Your stats', vi: 'Thành tích của bạn' },
  'stats.streak': { en: '{n}-day streak', vi: 'Chuỗi {n} ngày' },
  'stats.todayXp': { en: 'Today: {xp} of {goal} XP', vi: 'Hôm nay: {xp}/{goal} XP' },
  'stats.xpShort': { en: '{xp}/{goal} XP', vi: '{xp}/{goal} XP' },
  'stats.hearts': { en: '{n} of {max} hearts', vi: '{n}/{max} tim' },
  'stats.nextHeart': { en: 'Next heart in {min} min', vi: 'Tim tiếp theo sau {min} phút' },
  'stats.goalMet': { en: 'Daily goal reached!', vi: 'Đã đạt mục tiêu hôm nay!' },
  'stats.bestStreak': { en: 'Best streak: {n} days', vi: 'Chuỗi dài nhất: {n} ngày' },
  'dailyGoal.title': { en: 'Daily goal', vi: 'Mục tiêu hằng ngày' },
  'dailyGoal.change': { en: 'Change daily goal', vi: 'Đổi mục tiêu hằng ngày' },
  'dailyGoal.option': { en: '{xp} XP', vi: '{xp} XP' },
  'dailyGoal.optionLabel': { en: '{xp} XP per day', vi: '{xp} XP mỗi ngày' },
  'hearts.empty.title': { en: 'Out of hearts', vi: 'Hết tim rồi' },
  'hearts.empty.body': {
    en: 'You need a heart to start a lesson. Next heart in {min} min. Puzzles are still open!',
    vi: 'Bạn cần ít nhất một tim để bắt đầu bài học. Tim tiếp theo sau {min} phút. Bạn vẫn có thể giải câu đố!',
  },
  'hearts.lost': { en: 'You lost a heart. {n} left.', vi: 'Bạn bị mất một tim. Còn {n} tim.' },
  'hearts.noneLeft': {
    en: 'You’re out of hearts, but you can finish this lesson.',
    vi: 'Bạn đã hết tim, nhưng vẫn có thể hoàn thành bài học này.',
  },
  'lesson.hearts': { en: 'Hearts: {n}', vi: 'Tim: {n}' },
  'xp.earned': { en: '+{xp} XP', vi: '+{xp} XP' },
  'xp.none': { en: 'Already solved: no XP this time.', vi: 'Đã giải trước đó: lần này không có XP.' },

  // ---------- Puzzle list ----------
  'puzzles.title': { en: 'Puzzles', vi: 'Câu đố' },
  'puzzles.subtitle': { en: 'Find the winning move', vi: 'Tìm nước đi chiến thắng' },
  'puzzles.solvedCount': { en: '{done} of {total} puzzles solved', vi: 'Đã giải {done}/{total} câu đố' },
  'puzzles.groupBy': { en: 'Group puzzles by', vi: 'Nhóm câu đố theo' },
  'puzzles.byDifficulty': { en: 'Difficulty', vi: 'Độ khó' },
  'puzzles.byTheme': { en: 'Theme', vi: 'Chủ đề' },
  'puzzles.level': { en: 'Level {n}', vi: 'Cấp {n}' },
  'puzzles.number': { en: 'Puzzle {n}', vi: 'Câu đố {n}' },
  'puzzles.solved': { en: 'solved', vi: 'đã giải' },
  'puzzles.unsolved': { en: 'not solved yet', vi: 'chưa giải' },
  'goal.mate-in-1': { en: 'Mate in 1', vi: 'Chiếu bí 1 nước' },
  'goal.mate-in-2': { en: 'Mate in 2', vi: 'Chiếu bí 2 nước' },
  'goal.win-material': { en: 'Win material', vi: 'Ăn quân' },
  'goal.short.mate-in-1': { en: 'M1', vi: 'B1' },
  'goal.short.mate-in-2': { en: 'M2', vi: 'B2' },
  'goal.short.win-material': { en: '+', vi: '+' },
  'theme.chariot': { en: 'Chariot', vi: 'Xe' },
  'theme.horse': { en: 'Horse', vi: 'Mã' },
  'theme.cannon': { en: 'Cannon', vi: 'Pháo' },
  'theme.soldier': { en: 'Soldier', vi: 'Tốt' },
  'theme.double-check': { en: 'Double check', vi: 'Chiếu đôi' },
  'theme.flying-general': { en: 'Facing Generals', vi: 'Lộ mặt Tướng' },
  'theme.fork': { en: 'Fork', vi: 'Bắt đôi' },
  'theme.sacrifice': { en: 'Sacrifice', vi: 'Thí quân' },

  // ---------- Puzzle player ----------
  'puzzle.back': { en: 'Back to puzzles', vi: 'Quay lại danh sách câu đố' },
  'puzzle.toMove.red': { en: 'Red to move', vi: 'Đỏ đi' },
  'puzzle.toMove.black': { en: 'Black to move', vi: 'Đen đi' },
  'puzzle.prompt.mate-in-1': { en: 'Checkmate in one move.', vi: 'Chiếu bí trong một nước.' },
  'puzzle.prompt.mate-in-2': {
    en: 'Checkmate in two moves, whatever Black does.',
    vi: 'Chiếu bí trong hai nước, dù bên Đen đi thế nào.',
  },
  'puzzle.prompt.mate-in-2.neutral': {
    en: 'Checkmate in two moves, whatever your opponent does.',
    vi: 'Chiếu bí trong hai nước, dù đối phương đi thế nào.',
  },
  'puzzle.prompt.win-material': {
    en: 'Find the move that wins material.',
    vi: 'Tìm nước đi giúp bạn ăn được quân.',
  },
  'puzzle.yourMove': { en: 'Your move', vi: 'Đến lượt bạn' },
  'puzzle.opponentMoving': { en: 'Black replies…', vi: 'Bên Đen đang đi…' },
  'puzzle.opponentMoving.neutral': { en: 'Your opponent replies…', vi: 'Đối phương đang đi…' },
  'puzzle.hint': { en: 'Hint', vi: 'Gợi ý' },
  'puzzle.hintMore': { en: 'Show target', vi: 'Xem điểm đến' },
  'puzzle.showSolution': { en: 'Show solution', vi: 'Xem lời giải' },
  'puzzle.retry': { en: 'Try again', vi: 'Thử lại' },
  'puzzle.next': { en: 'Next puzzle', vi: 'Câu đố tiếp theo' },
  'puzzle.restart': { en: 'Try it yourself', vi: 'Tự giải lại' },
  'puzzle.solvedTitle': { en: 'Solved!', vi: 'Giải được rồi!' },
  'puzzle.solvedBody': { en: 'Great move. Keep going!', vi: 'Nước đi tuyệt vời. Tiếp tục nào!' },
  'puzzle.revealedTitle': { en: 'Solution', vi: 'Lời giải' },
  'puzzle.revealedBody': {
    en: 'That’s the winning line. Try another puzzle, or play it yourself.',
    vi: 'Đây là đường thắng. Hãy thử câu đố khác, hoặc tự giải lại.',
  },
  'puzzle.wrong': { en: 'Not the winning move', vi: 'Chưa phải nước thắng' },
  'puzzle.wrong.wrong.mate': {
    en: 'Your opponent can escape after that. Look for a stronger move.',
    vi: 'Sau nước đó đối phương vẫn thoát được. Hãy tìm nước mạnh hơn.',
  },
  'puzzle.wrong.wrong.material': {
    en: 'That doesn’t win material against your opponent’s best reply.',
    vi: 'Nước đó không ăn được quân nếu đối phương đáp trả tốt nhất.',
  },
  'puzzle.wrong.illegal': { en: 'That piece can’t move there.', vi: 'Quân đó không thể đi tới điểm này.' },
  'puzzle.wrong.unsafe': {
    en: 'That move would leave your General under attack.',
    vi: 'Nước đi đó khiến Tướng của bạn bị tấn công.',
  },
  'board.hint': { en: 'hint', vi: 'gợi ý' },

  // ---------- Puzzle hints (one per player step) ----------
  'hint.check': { en: 'Start with a check.', vi: 'Hãy bắt đầu bằng một nước chiếu.' },
  'hint.quiet': {
    en: 'The key move is not a check: first take away the General’s escape squares.',
    vi: 'Nước then chốt không phải nước chiếu: trước tiên hãy chặn đường thoát của Tướng.',
  },
  'hint.sacrifice': { en: 'Don’t be afraid to give up a piece.', vi: 'Đừng ngại thí một quân.' },
  'hint.cannon-screen': {
    en: 'A Cannon checks with exactly one piece between it and the General.',
    vi: 'Pháo chiếu khi có đúng một quân (ngòi) nằm giữa Pháo và Tướng.',
  },
  'hint.flying-general': {
    en: 'Your General controls its whole file. Use it.',
    vi: 'Tướng của bạn khống chế cả đường dọc. Hãy tận dụng nó.',
  },
  'hint.double-check': {
    en: 'Attack the General with two pieces at once.',
    vi: 'Hãy chiếu Tướng bằng hai quân cùng lúc.',
  },
  'hint.horse': { en: 'Your Horse can deliver the blow. Check its leg!', vi: 'Quân Mã có thể ra đòn. Nhớ kiểm tra chân Mã!' },
  'hint.fork': { en: 'Find a move that attacks two things at once.', vi: 'Tìm nước đi tấn công hai mục tiêu cùng lúc.' },
  'hint.free-piece': { en: 'One enemy piece is not protected.', vi: 'Có một quân của đối phương không được bảo vệ.' },
  'hint.chariot': {
    en: 'Your Chariot can reach the General along an open line.',
    vi: 'Xe của bạn có thể chiếu Tướng theo một đường trống.',
  },
  'hint.soldier': { en: 'Even a Soldier can deliver checkmate.', vi: 'Ngay cả quân Tốt cũng có thể chiếu bí.' },
  'hint.finish': { en: 'Now finish it: checkmate!', vi: 'Giờ kết thúc thôi: chiếu bí!' },
  'hint.collect': { en: 'Now collect the material.', vi: 'Giờ hãy ăn quân.' },

  // ---------- Unit 1: The board and the palace ----------
  'u1.title': { en: 'The board and the palace', vi: 'Bàn cờ và cung' },
  'u1.desc': {
    en: 'Points, river, palace, the General and its bodyguards.',
    vi: 'Giao điểm, sông, cung, quân Tướng và các quân hộ vệ.',
  },

  'u1l1.title': { en: 'The board', vi: 'Bàn cờ' },
  'u1l1.e1': {
    en: 'Xiangqi pieces stand on the points where lines cross: 9 lines across and 10 down. Red sits at the bottom and always moves first.',
    vi: 'Quân cờ tướng đặt trên các giao điểm: 9 đường dọc và 10 đường ngang. Bên Đỏ ở phía dưới và luôn đi trước.',
  },
  'u1l1.e3': {
    en: 'Each side has a palace: the 3×3 points marked with an X. Your General lives here.',
    vi: 'Mỗi bên có một cung: 3×3 điểm có đường chéo hình chữ X. Tướng của bạn ở trong cung.',
  },
  'u1l1.e4': { en: 'Tap all 9 points of your palace.', vi: 'Chạm vào cả 9 điểm trong cung của bạn.' },

  'u1l2.title': { en: 'The General', vi: 'Quân Tướng' },
  'u1l2.e2': { en: 'Tap every point the General can move to.', vi: 'Chạm vào mọi điểm Tướng có thể đi tới.' },

  'u1l3.title': { en: 'Advisor and Elephant', vi: 'Sĩ và Tượng' },

  // ---------- Unit 2: Chariot and Horse ----------
  'u2.title': { en: 'Chariot and Horse', vi: 'Xe và Mã' },
  'u2.desc': { en: 'The strongest piece, and the trickiest one.', vi: 'Quân mạnh nhất và quân khó đoán nhất.' },

  'u2l1.title': { en: 'The Chariot', vi: 'Quân Xe' },
  'u2l1.e1': {
    en: 'The Chariot (俥) slides any number of points in a straight line until something is in the way. It is the strongest piece.',
    vi: 'Xe (俥) đi thẳng bao nhiêu điểm cũng được cho tới khi gặp vật cản. Đây là quân mạnh nhất.',
  },
  'u2l1.e2': {
    en: 'Tap every point the Chariot can move to. It can’t pass your own pieces.',
    vi: 'Chạm vào mọi điểm Xe có thể đi tới. Xe không đi xuyên qua quân của mình.',
  },
  'u2l1.e3': { en: 'Capture the black Cannon with your Chariot.', vi: 'Dùng Xe ăn quân Pháo đen.' },
  'u2l1.e4': {
    en: 'The black Horse is protected by the black Chariot. Find the capture that wins material.',
    vi: 'Mã đen được Xe đen bảo vệ. Hãy tìm nước ăn quân có lợi.',
  },


  // ---------- Unit 3: Cannon and Soldier ----------
  'u3.title': { en: 'Cannon and Soldier', vi: 'Pháo và Tốt' },
  'u3.desc': {
    en: 'The jumping Cannon and the Soldier that grows stronger.',
    vi: 'Pháo ăn quân bằng cách nhảy, và Tốt mạnh lên khi qua sông.',
  },

  'u3l1.e1': {
    en: 'When it is not capturing, the Cannon (炮) moves exactly like a Chariot: any distance in a straight line.',
    vi: 'Khi không ăn quân, Pháo (炮) đi giống hệt Xe: đi thẳng bao xa cũng được.',
  },
  'u3l1.e2': {
    en: 'The Cannon can’t capture a piece directly in front of it. With nothing in between, the black Chariot is safe.',
    vi: 'Pháo không ăn được quân đứng ngay trước mặt. Không có quân ở giữa nên Xe đen vẫn an toàn.',
  },
  'u3l1.e3': {
    en: 'To capture, the Cannon jumps over exactly one piece (the “screen”) and lands on the enemy piece behind it.',
    vi: 'Để ăn quân, Pháo phải nhảy qua đúng một quân (gọi là “ngòi”) và ăn quân đối phương phía sau.',
  },
  'u3l1.e4': {
    en: 'Capture with the Cannon. Remember: it needs a screen.',
    vi: 'Dùng Pháo ăn quân. Nhớ rằng Pháo cần có ngòi.',
  },
  'u3l1.e5': {
    en: 'Your own piece can be the screen too. Win the black Chariot.',
    vi: 'Quân của mình cũng làm ngòi được. Hãy ăn Xe đen.',
  },
  'u3l1.e6': { en: 'Checkmate in one move with your two Cannons.', vi: 'Chiếu bí trong một nước bằng hai quân Pháo.' },

  'u3l2.e3': { en: 'Tap every point the Soldier can move to.', vi: 'Chạm vào mọi điểm Tốt có thể đi tới.' },

  // ---------- Unit 4: Check and checkmate ----------



  // ---------- Intermediate track ----------
  'u7.title': { en: 'Cannon mating patterns', vi: 'Sát cục bằng Pháo' },
  'u7.desc': {
    en: 'Double Cannon, the Smothered General and Horse-behind-Cannon.',
    vi: 'Trùng pháo, Muộn cung và Mã hậu pháo.',
  },
  'u7l1.title': { en: 'Double Cannon', vi: 'Trùng pháo' },
  'u7l1.e1': {
    en: 'Double Cannon: two Cannons on one line. The front Cannon is the rear Cannon’s screen, so the check cannot be blocked by a single piece, and the point in front of the General is hit too. Here the Red General’s open file also guards the side point.',
    vi: 'Trùng pháo: hai Pháo cùng một đường. Pháo trước làm ngòi cho Pháo sau, nên một quân chặn không đỡ được, và điểm ngay trước Tướng cũng bị khống chế. Ở đây đường dọc thông của Tướng Đỏ còn khóa luôn điểm bên cạnh.',
  },
  'u7l1.p1': { en: 'Checkmate in one with a Double Cannon.', vi: 'Chiếu bí trong một nước bằng thế Trùng pháo.' },
  'u7l1.p2': {
    en: 'Mate in 2: drive the General onto your Cannons’ line, then finish with a Double Cannon.',
    vi: 'Chiếu bí sau 2 nước: dồn Tướng vào đường của hai Pháo, rồi kết thúc bằng Trùng pháo.',
  },
  'u7l1.x1': {
    en: 'The rear Cannon jumps over the front one. The General cannot step forward, because that point is on the same line.',
    vi: 'Pháo sau bắn qua Pháo trước. Tướng không thể tiến lên vì điểm đó vẫn nằm trên cùng đường bắn.',
  },
  'u7l1.x2': {
    en: 'The Cannons shut the file and the Red General’s open file takes away the escape to the side. Never forget your own General!',
    vi: 'Hai Pháo khóa đường dọc, còn đường thông của Tướng Đỏ lấy mất lối thoát bên cạnh. Đừng quên Tướng của mình!',
  },
  'u7l1.x3': {
    en: 'The Chariot’s check pushed the General onto the Cannons’ file. A forcing check first, then the pattern.',
    vi: 'Nước chiếu của Xe đẩy Tướng vào đường dọc của hai Pháo. Chiếu ép trước, rồi mới ra thế cờ.',
  },
  'u7l1.x4': { en: 'Double Cannon works along a rank too, not only a file.', vi: 'Trùng pháo dùng được cả theo hàng ngang, không chỉ hàng dọc.' },

  'u7l2.title': { en: 'Smothered General', vi: 'Muộn cung' },
  'u7l2.e1': {
    en: 'Smothered General: the black General is boxed in by its own pieces. A Cannon checks, using one of them as the screen, and the General has nowhere to step.',
    vi: 'Muộn cung: Tướng đen bị chính quân nhà vây kín. Pháo chiếu, dùng một trong những quân đó làm ngòi, và Tướng không còn chỗ nào để đi.',
  },
  'u7l2.p1': {
    en: 'Checkmate in one. Look for a General hemmed in by its own pieces.',
    vi: 'Chiếu bí trong một nước. Hãy tìm Tướng bị chính quân nhà vây kín.',
  },
  'u7l2.x1': {
    en: 'Black’s own Advisor became the screen. Every point next to the General is blocked by a black piece.',
    vi: 'Chính quân Đen làm ngòi cho Pháo. Mọi điểm quanh Tướng đều bị quân Đen chặn.',
  },

  'u7l2.p2': {
    en: 'Mate in 2: prepare a Smothered General.',
    vi: 'Chiếu bí sau 2 nước: chuẩn bị thế Muộn cung.',
  },
  'u7l2.x2': {
    en: 'The first move took away Black’s only breathing room. Then the Cannon mated through Black’s own piece.',
    vi: 'Nước đầu lấy mất khoảng trống duy nhất của Đen. Sau đó Pháo chiếu bí xuyên qua chính quân Đen.',
  },
  'u7l3.x3': {
    en: 'The Horse jumped in front of the Cannon and became its screen, guarding the escape points as it landed.',
    vi: 'Mã nhảy lên trước Pháo để làm ngòi, đồng thời khống chế các điểm thoát ngay khi đáp xuống.',
  },

  'u7l3.title': { en: 'Horse-behind-Cannon', vi: 'Mã hậu pháo' },
  'u7l3.e1': {
    en: 'Horse-behind-Cannon: the Horse stands on the General’s line and acts as the screen, while it also guards the points beside the General. Each piece covers what the other cannot.',
    vi: 'Mã hậu pháo: Mã đứng trên đường của Tướng làm ngòi cho Pháo, đồng thời khống chế các điểm cạnh Tướng. Mỗi quân che chỗ hở của quân kia.',
  },
  'u7l3.p1': { en: 'Checkmate in one with Horse and Cannon.', vi: 'Chiếu bí trong một nước bằng Mã và Pháo.' },
  'u7l3.p2': {
    en: 'Mate in 2 with Horse and Cannon. Black will defend as well as possible.',
    vi: 'Chiếu bí sau 2 nước bằng Mã và Pháo. Đen sẽ phòng thủ tốt nhất có thể.',
  },
  'u7l3.x1': {
    en: 'The Horse is the screen and guards the escape squares at the same time.',
    vi: 'Mã vừa làm ngòi vừa khống chế các đường thoát.',
  },
  'u7l3.x2': {
    en: 'The Horse checked first and stayed on the General’s line, ready to be the Cannon’s screen.',
    vi: 'Mã chiếu trước rồi nằm lại trên đường của Tướng, sẵn sàng làm ngòi cho Pháo.',
  },

  'u8.title': { en: 'Horse and Chariot mates', vi: 'Sát cục bằng Mã và Xe' },
  'u8.desc': {
    en: 'The Palcorner Horse, two Chariots, Chariot and Horse, and your General in attack.',
    vi: 'Ngọa tào mã, Song xa, Xe Mã phối hợp và Tướng trợ chiến.',
  },
  'u8l1.title': { en: 'Palcorner Horse', vi: 'Ngọa tào mã' },
  'u8l1.e1': {
    en: 'Palcorner Horse: a Horse next to the palace corner checks the General from the side. Partners take the other points; here a Soldier covers two of them and the Red General’s file covers the last.',
    vi: 'Ngọa tào mã: Mã đứng sát góc cung chiếu Tướng từ bên hông. Các quân khác khóa những điểm còn lại; ở đây Tốt khóa hai điểm, đường dọc của Tướng Đỏ khóa điểm cuối.',
  },
  'u8l1.p1': { en: 'Checkmate in one with the Horse.', vi: 'Chiếu bí trong một nước bằng Mã.' },
  'u8l1.p2': { en: 'Mate in 2: prepare the Horse’s jump, then mate.', vi: 'Chiếu bí sau 2 nước: chuẩn bị đường nhảy cho Mã, rồi chiếu bí.' },
  'u8l1.p3': {
    en: 'Checkmate in one. The Horse is in place, but something blocks its leg.',
    vi: 'Chiếu bí trong một nước. Mã đã vào vị trí, nhưng có quân đang cản chân Mã.',
  },
  'u8l1.x1': {
    en: 'The Horse checks from beside the palace; its partners close every escape.',
    vi: 'Mã chiếu từ cạnh cung; các quân phối hợp đóng mọi lối thoát.',
  },
  'u8l1.x2': {
    en: 'Moving the Chariot unblocked the Horse’s leg: a discovered check. The Chariot now guards the escape.',
    vi: 'Xe rời đi để mở chân Mã: một nước chiếu mở. Giờ Xe khóa luôn đường thoát.',
  },

  'u8l2.title': { en: 'Two Chariots', vi: 'Song xa' },
  'u8l2.e1': {
    en: 'Two Chariots: one Chariot cuts off a whole rank, the other checks on the next one. The General is trapped between them.',
    vi: 'Song xa: một Xe khóa cả một hàng ngang, Xe kia chiếu ở hàng kế bên. Tướng bị kẹp giữa hai Xe.',
  },
  'u8l2.p1': { en: 'Mate in 2 with your two Chariots.', vi: 'Chiếu bí sau 2 nước bằng hai Xe.' },
  'u8l2.x1': {
    en: 'Check, then the other Chariot finishes. The Chariots take turns: one cuts off, one checks.',
    vi: 'Chiếu, rồi Xe kia kết thúc. Hai Xe thay phiên: một Xe khóa đường, một Xe chiếu.',
  },
  'u8l2.x2': {
    en: 'The first move was not a check: it built a wall behind the General. Black had no answer to the coming check.',
    vi: 'Nước đầu không chiếu: nó dựng một bức tường sau lưng Tướng. Đen không có cách đỡ nước chiếu tiếp theo.',
  },

  'u8l3.title': { en: 'Chariot and Horse', vi: 'Xe Mã phối hợp' },
  'u8l3.e1': {
    en: 'Chariot and Horse: the Horse takes away points the Chariot cannot reach, and the Chariot checks along the open line.',
    vi: 'Xe Mã phối hợp: Mã khống chế những điểm Xe không với tới, còn Xe chiếu theo đường thông.',
  },
  'u8l3.p1': { en: 'Mate in 2 with Chariot and Horse.', vi: 'Chiếu bí sau 2 nước bằng Xe và Mã.' },
  'u8l3.x1': {
    en: 'One piece checks, the other covers the escape. Watch which points each piece controls.',
    vi: 'Một quân chiếu, quân kia khóa đường thoát. Hãy để ý mỗi quân khống chế những điểm nào.',
  },

  'u8l4.title': { en: 'Your General attacks', vi: 'Tướng trợ chiến' },
  'u8l4.e1': {
    en: 'The Generals may never face each other on an open file. So your General controls its whole file and can guard an escape point all the way across the board.',
    vi: 'Hai Tướng không được đối mặt trên một đường dọc thông. Vì vậy Tướng của bạn khống chế cả đường dọc và có thể khóa điểm thoát ở tận bên kia bàn cờ.',
  },
  'u8l4.p1': {
    en: 'Checkmate in one. Your General helps.',
    vi: 'Chiếu bí trong một nước. Tướng của bạn sẽ hỗ trợ.',
  },
  'u8l4.p2': {
    en: 'Mate in 2. Use the General as an attacker.',
    vi: 'Chiếu bí sau 2 nước. Hãy dùng Tướng như một quân tấn công.',
  },
  'u8l4.x1': {
    en: 'The black General cannot step onto your General’s file: that is the point it needed.',
    vi: 'Tướng đen không được bước vào đường dọc của Tướng bạn: đó chính là điểm nó cần.',
  },
  'u8l4.x2': {
    en: 'A quiet General move! It took away an escape point, and Black could not stop the mate.',
    vi: 'Một nước đi Tướng êm! Nó lấy mất điểm thoát, và Đen không thể ngăn nước chiếu bí.',
  },

  'u9.title': { en: 'Tactics', vi: 'Chiến thuật' },
  'u9.desc': {
    en: 'Forks, double check, and stopping your opponent’s mate.',
    vi: 'Đòn bắt đôi, chiếu kép và cách chặn đòn chiếu bí của đối phương.',
  },
  'u9l1.title': { en: 'Forks', vi: 'Bắt đôi' },
  'u9l1.e1': {
    en: 'A fork attacks two things at once. The strongest fork is a check that also attacks a piece: Black must save the General, and then you take the piece.',
    vi: 'Bắt đôi là tấn công hai mục tiêu cùng lúc. Đòn mạnh nhất là nước chiếu đồng thời đe dọa một quân: Đen buộc phải cứu Tướng, rồi bạn ăn quân kia.',
  },
  'u9l1.p1': {
    en: 'Win material in 2: check and attack at the same time.',
    vi: 'Thắng quân sau 2 nước: vừa chiếu vừa tấn công.',
  },
  'u9l1.x1': {
    en: 'Check plus attack: Black could only save the General, so the other piece fell.',
    vi: 'Vừa chiếu vừa đánh: Đen chỉ kịp cứu Tướng, nên quân kia bị ăn.',
  },
  'u9l1.x2': {
    en: 'The Horse fork: one jump checked the General and attacked a piece. Horses are the best forking pieces.',
    vi: 'Mã bắt đôi: một bước nhảy vừa chiếu Tướng vừa đe dọa quân khác. Mã là quân bắt đôi lợi hại nhất.',
  },
  'u9l1.x3': {
    en: 'Once the screen changed, the Cannon could take. Watch how each move adds or removes a Cannon’s screen.',
    vi: 'Khi ngòi thay đổi, Pháo ăn được quân. Hãy để ý mỗi nước đi thêm hay bớt ngòi cho Pháo thế nào.',
  },
  'u9l2.title': { en: 'Double check', vi: 'Chiếu kép' },
  'u9l2.e1': {
    en: 'Double check: two pieces give check at once. Blocking one line or capturing one checker is not enough, so the General usually has to move, and often cannot.',
    vi: 'Chiếu kép: hai quân cùng chiếu một lúc. Chặn một đường hay ăn một quân chiếu là không đủ, nên Tướng thường phải tự chạy, và nhiều khi không chạy được.',
  },
  'u9l2.p1': { en: 'Mate in 2. Look for a double check.', vi: 'Chiếu bí sau 2 nước. Hãy tìm nước chiếu kép.' },
  'u9l2.x1': {
    en: 'Moving one piece opened a second line of attack. Two checks at once leave very few defences.',
    vi: 'Đi một quân để mở thêm một đường tấn công. Hai nước chiếu cùng lúc khiến đối phương gần như không thể đỡ.',
  },
  'u9l3.title': { en: 'Stop the threat', vi: 'Chặn đòn đe dọa' },
  'u9l3.e1': {
    en: 'Before every move, ask: what does my opponent threaten? Here Black is ready to checkmate. Find Black’s mating move first, then look for the move that stops it.',
    vi: 'Trước mỗi nước, hãy tự hỏi: đối phương đang đe dọa gì? Ở đây Đen sắp chiếu bí. Hãy tìm nước chiếu bí của Đen trước, rồi tìm nước để chặn nó.',
  },
  'u9l3.p1': {
    en: 'Black threatens checkmate. Find a move that stops it.',
    vi: 'Đen đang dọa chiếu bí. Hãy tìm nước đi để chặn đòn đó.',
  },
  'u9l3.x1': {
    en: 'Threat stopped. Only one or two moves save the game here; spotting the threat is what makes them easy to find.',
    vi: 'Đã chặn được. Ở đây chỉ có một hai nước cứu được ván cờ; nhận ra mối đe dọa giúp bạn tìm thấy chúng dễ dàng.',
  },

  'u10.title': { en: 'Combinations', vi: 'Đòn phối hợp' },
  'u10.desc': {
    en: 'Sacrifices, quiet moves and mate in three against the best defence.',
    vi: 'Thí quân, nước êm và chiếu bí sau ba nước trước cách phòng thủ tốt nhất.',
  },
  'u10l1.title': { en: 'Sacrifice to mate', vi: 'Thí quân để chiếu bí' },
  'u10l1.e1': {
    en: 'A sacrifice gives up material to force the enemy General or its defenders onto worse points. Here Red gave a whole Chariot to pull the General forward, and now Black’s own Advisor is the Cannon’s screen.',
    vi: 'Thí quân là bỏ quân để ép Tướng hoặc quân phòng thủ của đối phương vào chỗ xấu. Ở đây Đỏ thí hẳn một Xe để kéo Tướng lên, và giờ chính Sĩ đen làm ngòi cho Pháo.',
  },
  'u10l1.p1': {
    en: 'Mate in 2. The first move gives up a piece.',
    vi: 'Chiếu bí sau 2 nước. Nước đầu tiên phải thí một quân.',
  },
  'u10l1.x1': {
    en: 'Material does not matter when the General falls. Taking the sacrifice was Black’s best try, and it still lost.',
    vi: 'Quân nhiều ít không quan trọng khi Tướng bị bắt. Ăn quân thí là cách chống đỡ tốt nhất của Đen, nhưng vẫn thua.',
  },
  'u10l2.title': { en: 'Quiet moves', vi: 'Nước êm' },
  'u10l2.e1': {
    en: 'Not every winning move is a check. A quiet move sets up two threats or takes away an escape point. Here the first Cannon move opened the Red General’s file and lined up a Double Cannon.',
    vi: 'Không phải nước thắng nào cũng là nước chiếu. Nước êm tạo hai mối đe dọa hoặc lấy mất điểm thoát. Ở đây nước Pháo đầu tiên mở đường dọc cho Tướng Đỏ và xếp thế Trùng pháo.',
  },
  'u10l2.p1': {
    en: 'Mate in 2. The first move is not a check.',
    vi: 'Chiếu bí sau 2 nước. Nước đầu tiên không phải nước chiếu.',
  },
  'u10l2.x1': {
    en: 'After the quiet move Black had no defence against every mating threat.',
    vi: 'Sau nước êm, Đen không thể đỡ được mọi đòn chiếu bí.',
  },
  'u10l3.title': { en: 'Mate in 3', vi: 'Chiếu bí sau 3 nước' },
  'u10l3.e1': {
    en: 'Longer combinations: each check pushes the General somewhere worse, until the last one mates. Count Black’s replies at every step.',
    vi: 'Đòn phối hợp dài hơn: mỗi nước chiếu dồn Tướng vào chỗ tệ hơn, cho tới nước chiếu bí cuối cùng. Hãy tính các nước đáp của Đen ở từng bước.',
  },
  'u10l3.p1': { en: 'Mate in 3 against the best defence.', vi: 'Chiếu bí sau 3 nước trước cách phòng thủ tốt nhất.' },
  'u10l3.x1': {
    en: 'Every move was forcing, so Black never had time to defend.',
    vi: 'Nước nào cũng ép buộc, nên Đen không bao giờ có thời gian phòng thủ.',
  },

  // ---------- Advanced track ----------
  'u11.title': { en: 'Hidden attacks', vi: 'Đòn đánh ẩn' },
  'u11.desc': {
    en: 'Discovered checks, decoy sacrifices and stopping a mate in 2.',
    vi: 'Chiếu mở, thí quân dụ và chặn đòn chiếu bí sau 2 nước.',
  },
  'u11l1.title': { en: 'Discovered check', vi: 'Chiếu mở' },
  'u11l1.e1': {
    en: 'Discovered check: one piece moves, and a different piece gives the check. It can step out of a Chariot’s or Cannon’s line, or step in as a Cannon’s screen. The piece that moved is free to make its own threat.',
    vi: 'Chiếu mở: một quân di chuyển, và một quân khác chiếu Tướng. Quân đó có thể rời khỏi đường của Xe hay Pháo, hoặc bước vào làm ngòi cho Pháo. Quân vừa đi được tự do tạo đe dọa riêng.',
  },
  'u11l1.p': { en: 'Mate in 2. Start with a discovered check.', vi: 'Chiếu bí sau 2 nước. Hãy bắt đầu bằng một nước chiếu mở.' },
  'u11l1.x': {
    en: 'The check came from a piece that did not move, so Black had to answer it while your other piece got into position.',
    vi: 'Nước chiếu đến từ một quân không di chuyển, nên Đen phải đỡ nó trong khi quân kia của bạn vào vị trí.',
  },
  'u11l2.title': { en: 'Decoy', vi: 'Đòn dụ' },
  'u11l2.e1': {
    en: 'A decoy sacrifice lures a black piece, or the General itself, onto a bad point: there it blocks its own General or walks into a mating net. In the next position Red’s first move offers a piece. Look for the point you want the bait taken on.',
    vi: 'Thí quân dụ là nhử một quân Đen, hoặc chính Tướng, vào một điểm xấu: ở đó nó chặn đường Tướng nhà hoặc đi vào lưới chiếu bí. Ở thế tiếp theo, nước đầu của Đỏ dâng một quân. Hãy tìm điểm mà bạn muốn Đen ăn mồi.',
  },
  'u11l2.p': { en: 'Mate in 3. The first move offers a piece.', vi: 'Chiếu bí sau 3 nước. Nước đầu tiên dâng một quân.' },
  'u11l2.x': {
    en: 'Taking the bait was Black’s best try, but afterwards a black piece stood on the wrong point.',
    vi: 'Ăn mồi là cách chống đỡ tốt nhất của Đen, nhưng sau đó một quân Đen đứng sai chỗ.',
  },
  'u11l3.title': { en: 'Stop the mate in 2', vi: 'Chặn đòn chiếu bí 2 nước' },
  'u11l3.e1': {
    en: 'Look one move deeper. Black threatens a forced mate in two moves, so a move that only stops the first check may not be enough. List Black’s checks and captures, find the key point or piece, then protect it.',
    vi: 'Hãy nhìn sâu thêm một nước. Đen dọa chiếu bí bắt buộc sau hai nước, nên chỉ chặn nước chiếu đầu có thể chưa đủ. Hãy liệt kê các nước chiếu và ăn quân của Đen, tìm điểm hoặc quân then chốt, rồi bảo vệ nó.',
  },
  'u11l3.p': {
    en: 'Black threatens mate in 2. Find a move that stops it.',
    vi: 'Đen dọa chiếu bí sau 2 nước. Hãy tìm nước đi để chặn.',
  },
  'u11l3.x': {
    en: 'Threat stopped: after your move Black has no forced mate in 2.',
    vi: 'Đã chặn được: sau nước của bạn, Đen không còn đòn chiếu bí bắt buộc sau 2 nước.',
  },

  'u12.title': { en: 'Mate in 3', vi: 'Chiếu bí sau 3 nước' },
  'u12.desc': {
    en: 'Three-move attacks: keep checking, finish with Horse or Cannon, and start quietly.',
    vi: 'Đòn tấn công ba nước: chiếu liên tục, kết thúc bằng Mã hoặc Pháo, và khởi đầu bằng nước êm.',
  },
  'u12l1.title': { en: 'Check, check, mate', vi: 'Chiếu liên hoàn' },
  'u12l1.e1': {
    en: 'The simplest long attack is a chain of checks: each one leaves the General fewer points, until none are left. Here three checks in a row ended the game.',
    vi: 'Đòn tấn công dài đơn giản nhất là một chuỗi nước chiếu: mỗi nước làm Tướng còn ít điểm hơn, cho đến khi hết đường. Ở đây ba nước chiếu liên tiếp đã kết thúc ván cờ.',
  },
  'u12l1.p': { en: 'Mate in 3. Every move is a check.', vi: 'Chiếu bí sau 3 nước. Nước nào cũng là nước chiếu.' },
  'u12l1.x': {
    en: 'Each check left Black fewer choices, until there were none.',
    vi: 'Mỗi nước chiếu khiến Đen ít lựa chọn hơn, cho đến khi không còn lựa chọn nào.',
  },
  'u12l2.title': { en: 'Horse and Cannon finish', vi: 'Mã Pháo kết thúc' },
  'u12l2.e1': {
    en: 'Chariots often clear the way, but the Horse and the Cannon deliver many final blows: they attack from angles, and over screens, that defenders cannot easily cover.',
    vi: 'Xe thường mở đường, nhưng Mã và Pháo hay ra đòn kết thúc: chúng tấn công từ những góc, và qua ngòi, mà quân phòng thủ khó che chắn.',
  },
  'u12l2.p': {
    en: 'Mate in 3. The Horse or the Cannon deals the final blow.',
    vi: 'Chiếu bí sau 3 nước. Mã hoặc Pháo ra đòn cuối cùng.',
  },
  'u12l2.x': {
    en: 'The last check came from an angle Black could not block.',
    vi: 'Nước chiếu cuối đến từ một hướng mà Đen không thể chặn.',
  },
  'u12l3.title': { en: 'The quiet start', vi: 'Khởi đầu bằng nước êm' },
  'u12l3.e1': {
    en: 'Sometimes the strongest first move is not a check. A quiet move can take away an escape point or bring one more piece into the attack, and Black has no time to stop both threats.',
    vi: 'Đôi khi nước đầu mạnh nhất không phải nước chiếu. Một nước êm có thể lấy mất điểm thoát hoặc đưa thêm một quân vào tấn công, và Đen không kịp chặn cả hai mối đe dọa.',
  },
  'u12l3.p': { en: 'Mate in 3. The first move is not a check.', vi: 'Chiếu bí sau 3 nước. Nước đầu tiên không phải nước chiếu.' },
  'u12l3.x': {
    en: 'The quiet move created a threat Black could not answer in time.',
    vi: 'Nước êm tạo ra mối đe dọa mà Đen không kịp đối phó.',
  },

  // ---------- Expert track ----------
  'u13.title': { en: 'Expert technique', vi: 'Kỹ thuật chuyên gia' },
  'u13.desc': {
    en: 'Only-move defence, quiet moves on a full board, and discovered attacks over three moves.',
    vi: 'Phòng thủ bằng nước duy nhất, nước êm trên bàn cờ đầy, và chiếu mở trong ba nước.',
  },
  'u13l1.title': { en: 'The only move', vi: 'Nước duy nhất' },
  'u13l1.e1': {
    en: 'One move often decides the game. In these positions Black threatens mate in 2 and exactly one move saves you: every other move loses.',
    vi: 'Một nước thường quyết định ván cờ. Ở những thế này Đen dọa chiếu bí sau 2 nước và chỉ đúng một nước cứu được bạn: mọi nước khác đều thua.',
  },
  'u13l1.p': {
    en: 'Black threatens mate in 2. Only one move saves you.',
    vi: 'Đen dọa chiếu bí sau 2 nước. Chỉ một nước cứu được bạn.',
  },
  'u13l1.x': { en: 'That was the only move. Well defended!', vi: 'Đó là nước duy nhất. Phòng thủ rất tốt!' },
  'u13l2.title': { en: 'Quiet moves, full board', vi: 'Nước êm trên bàn cờ đầy' },
  'u13l2.e1': {
    en: 'With many pieces on the board, checks are easy to find but often lead nowhere. Look for the quiet move that adds an attacker or removes a defender.',
    vi: 'Khi bàn cờ còn nhiều quân, nước chiếu dễ tìm nhưng thường không đi đến đâu. Hãy tìm nước êm thêm một quân tấn công hoặc loại bỏ một quân phòng thủ.',
  },
  'u13l2.p': {
    en: 'Mate in 3 on a full board. Not every move is a check.',
    vi: 'Chiếu bí sau 3 nước trên bàn cờ đầy. Không phải nước nào cũng là nước chiếu.',
  },
  'u13l2.x': {
    en: 'A quiet move in the middle of the attack made the difference.',
    vi: 'Một nước êm giữa đòn tấn công đã tạo nên khác biệt.',
  },
  'u13l3.title': { en: 'Discovered attack in 3', vi: 'Chiếu mở trong 3 nước' },
  'u13l3.e1': {
    en: 'A discovered check is even stronger in a longer attack: while Black answers the check, the piece that moved takes up its best point for the next blow.',
    vi: 'Chiếu mở còn mạnh hơn trong đòn tấn công dài: trong lúc Đen đỡ nước chiếu, quân vừa đi chiếm điểm tốt nhất cho đòn tiếp theo.',
  },
  'u13l3.p': { en: 'Mate in 3. Start with a discovered check.', vi: 'Chiếu bí sau 3 nước. Hãy bắt đầu bằng một nước chiếu mở.' },
  'u13l3.x': {
    en: 'The discovered check gained a free move for your attack.',
    vi: 'Nước chiếu mở giúp đòn tấn công có thêm một nước miễn phí.',
  },

  'u14.title': { en: 'Mate in 4', vi: 'Chiếu bí sau 4 nước' },
  'u14.desc': {
    en: 'Four-move combinations against the best defence.',
    vi: 'Đòn phối hợp bốn nước trước cách phòng thủ tốt nhất.',
  },
  'u14l1.title': { en: 'Mate in 4', vi: 'Chiếu bí sau 4 nước' },
  'u14l1.e1': {
    en: 'Four moves deep: calculate Black’s best reply after each of your moves. Black always chooses the defence that lasts longest, so a line that works against a weak reply is not enough.',
    vi: 'Tính sâu bốn nước: sau mỗi nước của bạn, hãy tính nước đáp tốt nhất của Đen. Đen luôn chọn cách phòng thủ kéo dài nhất, nên một biến chỉ thắng được nước đáp yếu là chưa đủ.',
  },
  'u14l1.p': { en: 'Mate in 4 against the best defence.', vi: 'Chiếu bí sau 4 nước trước cách phòng thủ tốt nhất.' },
  'u14l1.x': {
    en: 'Four moves, and Black never escaped. Excellent calculation!',
    vi: 'Bốn nước, và Đen không bao giờ thoát được. Tính toán xuất sắc!',
  },
  'u14l2.title': { en: 'The quiet follow-up', vi: 'Nước êm giữa đòn' },
  'u14l2.e1': {
    en: 'Long attacks often need a pause: after a few checks, one quiet move brings the last piece in or takes away the last escape point. Black gets a free move, but nothing useful to do with it.',
    vi: 'Đòn tấn công dài thường cần một nhịp dừng: sau vài nước chiếu, một nước êm đưa quân cuối cùng vào trận hoặc lấy mất điểm thoát cuối cùng. Đen được đi một nước, nhưng không làm được gì hữu ích.',
  },
  'u14l2.p': {
    en: 'Mate in 4. Somewhere in the attack there is a quiet move.',
    vi: 'Chiếu bí sau 4 nước. Ở đâu đó trong đòn tấn công có một nước êm.',
  },
  'u14l2.x': {
    en: 'The quiet move in the middle was the key: Black had a free move and no defence.',
    vi: 'Nước êm ở giữa đòn là then chốt: Đen được đi tự do nhưng không có cách phòng thủ.',
  },

  // ---------- Master track ----------
  'u15.title': { en: 'Master play', vi: 'Đẳng cấp kiện tướng' },
  'u15.desc': {
    en: 'Quiet mates in 4, full-board attacks, and stopping a mate in 3.',
    vi: 'Chiếu bí 4 nước với nước êm, tấn công trên bàn cờ đầy, và chặn đòn chiếu bí sau 3 nước.',
  },
  'u15l1.title': { en: 'Quiet mate in 4', vi: 'Chiếu bí 4 nước với nước êm' },
  'u15l1.e1': {
    en: 'The hardest attacks contain a quiet move: no check, no capture, just a better point for a piece. Masters find it by asking what Black would do if they could pass.',
    vi: 'Những đòn tấn công khó nhất có một nước êm: không chiếu, không ăn quân, chỉ đưa một quân tới điểm tốt hơn. Kiện tướng tìm ra nó bằng cách tự hỏi Đen sẽ làm gì nếu được bỏ lượt.',
  },
  'u15l1.p': {
    en: 'Mate in 4. At least one of your moves is not a check.',
    vi: 'Chiếu bí sau 4 nước. Ít nhất một nước của bạn không phải nước chiếu.',
  },
  'u15l1.x': {
    en: 'You found the quiet move inside a four-move attack. Master level!',
    vi: 'Bạn đã tìm ra nước êm trong đòn tấn công bốn nước. Đẳng cấp kiện tướng!',
  },
  'u15l2.title': { en: 'Full-board mate in 4', vi: 'Chiếu bí 4 nước trên bàn cờ đầy' },
  'u15l2.e1': {
    en: 'Real games are crowded. With defenders everywhere, check which black pieces can block, capture or cover each point before you commit to an attack.',
    vi: 'Ván cờ thật thường đông quân. Khi quân phòng thủ ở khắp nơi, hãy kiểm tra quân Đen nào có thể chặn, ăn quân hay che từng điểm trước khi quyết định tấn công.',
  },
  'u15l2.p': { en: 'Mate in 4 on a full board.', vi: 'Chiếu bí sau 4 nước trên bàn cờ đầy.' },
  'u15l2.x': {
    en: 'Every defender was accounted for. Mate in 4!',
    vi: 'Mọi quân phòng thủ đều đã được tính đến. Chiếu bí sau 4 nước!',
  },
  'u15l3.title': { en: 'Master challenge', vi: 'Thử thách kiện tướng' },
  'u15l3.e1': {
    en: 'The final test mixes attack and defence, with no hint about which is which: first a mate in 3 to stop, then three mates in 4. Look at both sides’ threats before every move.',
    vi: 'Bài kiểm tra cuối kết hợp tấn công và phòng thủ, không báo trước đâu là đâu: đầu tiên chặn một đòn chiếu bí sau 3 nước, sau đó là ba đòn chiếu bí sau 4 nước. Hãy xem mối đe dọa của cả hai bên trước mỗi nước đi.',
  },
  'u15l3.p1': {
    en: 'Black threatens mate in 3. Only one move saves you.',
    vi: 'Đen dọa chiếu bí sau 3 nước. Chỉ một nước cứu được bạn.',
  },
  'u15l3.x1': {
    en: 'The only defence, three moves deep. Master level!',
    vi: 'Nước phòng thủ duy nhất, tính sâu ba nước. Đẳng cấp kiện tướng!',
  },
  'u15l3.p2': { en: 'Mate in 4 against the best defence.', vi: 'Chiếu bí sau 4 nước trước cách phòng thủ tốt nhất.' },
  'u15l3.x2': {
    en: 'Master challenge complete. Calculated to the end!',
    vi: 'Hoàn thành thử thách kiện tướng. Tính toán đến tận cùng!',
  },

  // ---------- New course: b01 "Board, notation and the goal" (S3.1.a; lessons b01l1–b01l4 + check pool b01-check) ----------
  'b01.title': { en: 'Board, notation and the goal', vi: 'Bàn cờ, ký hiệu và mục tiêu' },
  'b01.desc': {
    en: 'Points, river and palaces, the starting armies, how a game is won, and how to read a written move.',
    vi: 'Giao điểm, sông và cung, thế bày quân ban đầu, cách thắng một ván cờ và cách đọc một nước đi được ghi lại.',
  },
  'b01l1.title': { en: 'Points, files and ranks', vi: 'Giao điểm, cột và hàng' },
  'b01l2.title': { en: 'Setting up both armies', vi: 'Bày quân cho cả hai bên' },
  'b01l3.title': { en: 'How a game ends', vi: 'Ván cờ kết thúc thế nào' },
  'b01l4.title': { en: 'Reading moves', vi: 'Đọc nước đi' },
  'b01.r.other': {
    en: 'That is not the written move. Read it again: the piece letter, the file it stands on, the sign (+ forward, - back, = across) and the number.',
    vi: 'Đó không phải nước được ghi. Hãy đọc lại: chữ cái của quân, cột quân đó đang đứng, dấu (. tiến, / thoái, - bình) và con số.',
  },
  'b01.r.other.black': {
    en: 'That is not the written move. As Black, count the files from your own right, along the bottom edge of the turned board, then read the sign and the number.',
    vi: 'Đó không phải nước được ghi. Khi cầm quân Đen, hãy đếm cột từ bên tay phải của bạn, dọc mép dưới của bàn cờ đã xoay, rồi đọc dấu và con số.',
  },
  'b01.r.loses': {
    en: 'That is not the written move, and it would also leave a piece to be taken.',
    vi: 'Đó không phải nước được ghi, và nó còn để một quân bị bắt.',
  },
  'b01l1-01.text': {
    en: 'Xiangqi pieces stand on the points where the lines cross, not inside the squares: 9 files run up the board and 10 ranks run across it. The river in the middle splits the board in half. The highlighted half is Red’s side; the other half is Black’s side.',
    vi: 'Quân cờ tướng đặt trên các giao điểm, nơi các đường cắt nhau, chứ không nằm trong ô vuông: có 9 cột chạy dọc và 10 hàng chạy ngang. Con sông ở giữa chia đôi bàn cờ. Nửa được tô sáng là phần sân của bên Đỏ; nửa còn lại là phần sân của bên Đen.',
  },
  'b01l1-02.text': {
    en: 'The river is not a wall. This Chariot can run straight up its file, across the river, to the far edge. Only the Elephant is stopped: the dots show that this Elephant, standing at the river, can only go back. (Soldiers cross too, and move differently once across: you will learn that later.)',
    vi: 'Con sông không phải bức tường. Quân Xe này có thể đi thẳng theo cột của nó, qua sông, tới tận mép bên kia. Chỉ có Tượng bị chặn lại: các chấm cho thấy quân Tượng đứng sát sông này chỉ có thể lùi về. (Tốt cũng qua sông được, và sau khi qua sông thì đi khác đi: bạn sẽ học sau.)',
  },
  'b01l1-03.text': {
    en: 'Each side has a palace: the 3 × 3 points marked with an X, on its own back three ranks. The General and its two Advisors never leave it. The highlighted points are Red’s palace; Black’s palace is at the top.',
    vi: 'Mỗi bên có một cung: 3 × 3 giao điểm có đường chéo hình chữ X, nằm ở ba hàng cuối của bên mình. Tướng và hai quân Sĩ không bao giờ rời cung. Các điểm được tô sáng là cung của bên Đỏ; cung của bên Đen ở phía trên.',
  },
  'b01l1-04.prompt': {
    en: 'Tap all 9 points of your palace (the box with the X, around your General).',
    vi: 'Chạm vào cả 9 điểm trong cung của bạn (khung có chữ X, quanh Tướng của bạn).',
  },
  'b01l1-04.expl': {
    en: 'Your palace is 3 files wide and 3 ranks deep: 9 points in all, corners included.',
    vi: 'Cung của bạn rộng 3 cột, sâu 3 hàng: tổng cộng 9 điểm, kể cả các góc.',
  },
  'b01l1-05.prompt': {
    en: 'You play Black, so your army is at the bottom. Tap all 9 points of your palace.',
    vi: 'Bạn cầm quân Đen nên quân của bạn ở phía dưới. Chạm vào cả 9 điểm trong cung của bạn.',
  },
  'b01l1-05.expl': {
    en: 'Black’s palace has the same shape as Red’s: 9 points around your General, on your back three ranks.',
    vi: 'Cung của bên Đen có cùng hình dạng với cung bên Đỏ: 9 điểm quanh Tướng của bạn, ở ba hàng cuối của bạn.',
  },
  'b01l1-06.prompt': { en: 'Which statements are true? Tick all of them.', vi: 'Những câu nào đúng? Hãy chọn tất cả.' },
  'b01l1-06.a.t': { en: 'Pieces stand on the points where lines cross', vi: 'Quân cờ đặt trên giao điểm của các đường' },
  'b01l1-06.a': {
    en: 'Right: every piece stands on a point, like the pieces in this position.',
    vi: 'Đúng: mọi quân cờ đều đứng trên giao điểm, như các quân trong thế cờ này.',
  },
  'b01l1-06.b.t': { en: 'Elephants can never cross the river', vi: 'Tượng không bao giờ được qua sông' },
  'b01l1-06.b': {
    en: 'Right: like the Elephants here, an Elephant stays on its own side of the river.',
    vi: 'Đúng: giống các quân Tượng ở đây, Tượng luôn ở phần sân bên mình.',
  },
  'b01l1-06.c.t': { en: 'Pieces stand inside the squares, as in chess', vi: 'Quân cờ đặt trong các ô vuông, như cờ vua' },
  'b01l1-06.c': {
    en: 'No: look at the board. The pieces sit on the crossing points, never inside a square.',
    vi: 'Không: hãy nhìn bàn cờ. Các quân nằm trên giao điểm, không bao giờ nằm trong ô vuông.',
  },
  'b01l1-06.d.t': { en: 'No piece can cross the river', vi: 'Không quân nào được qua sông' },
  'b01l1-06.d': {
    en: 'No: the Chariot here could cross at once. The river itself stops only the Elephants; the General and Advisors never reach it, because they stay in their palace.',
    vi: 'Không: quân Xe ở đây có thể qua sông ngay. Bản thân con sông chỉ chặn Tượng; Tướng và Sĩ không bao giờ tới sông, vì chúng ở yên trong cung.',
  },
  'b01l1-07.prompt': { en: 'Tap the centre point of your opponent’s palace.', vi: 'Chạm vào điểm chính giữa cung của đối phương.' },
  'b01l1-07.expl': {
    en: 'The centre of a palace is where the two diagonals of the X cross: here, right in front of Black’s General.',
    vi: 'Điểm giữa cung là nơi hai đường chéo của chữ X cắt nhau: ở đây là ngay trước mặt Tướng Đen.',
  },
  'b01l1-08.prompt': {
    en: 'Tap the point on the middle file at the edge of the river on your side.',
    vi: 'Chạm vào điểm trên cột giữa, sát mép sông ở phần sân của bạn.',
  },
  'b01l1-08.expl': {
    en: 'Your side ends at the river: this point is on its last rank, on the middle file. One step further and a piece is on Red’s side.',
    vi: 'Phần sân của bạn kết thúc ở bờ sông: điểm này nằm ở hàng cuối cùng trước sông, trên cột giữa. Tiến thêm một bước là quân đã sang phần sân bên Đỏ.',
  },
  'b01l2-01.text': {
    en: 'The starting position. Each army has 16 pieces: on its back rank a Chariot, a Horse, an Elephant and an Advisor on each side of the General; two Cannons on the third rank; five Soldiers on the fourth. Red’s army is at the bottom here; when you play Black the board turns, so your army is at the bottom. Red always moves first, then the sides take turns, one move each.',
    vi: 'Thế bày quân ban đầu. Mỗi bên có 16 quân: ở hàng cuối là Xe, Mã, Tượng và Sĩ ở mỗi bên Tướng; hai Pháo ở hàng thứ ba; năm Tốt ở hàng thứ tư. Ở đây quân Đỏ ở phía dưới; khi bạn cầm quân Đen, bàn cờ xoay lại để quân của bạn ở phía dưới. Bên Đỏ luôn đi trước, sau đó hai bên lần lượt đi, mỗi lần một nước.',
  },
  'b01l2-02.text': {
    en: 'The same position seen from Black’s side. Black’s army stands exactly like Red’s: Chariots in the corners, then Horses, Elephants, Advisors and the General in the middle; Cannons on the third rank, Soldiers on the fourth. Black still waits for Red’s first move.',
    vi: 'Cùng thế cờ đó nhìn từ phía bên Đen. Quân Đen được bày giống hệt quân Đỏ: Xe ở hai góc, rồi đến Mã, Tượng, Sĩ và Tướng ở giữa; Pháo ở hàng thứ ba, Tốt ở hàng thứ tư. Bên Đen vẫn chờ nước đi đầu tiên của bên Đỏ.',
  },
  'b01l2-03.text': {
    en: 'Careful: this is not the starting position. Red’s Horses and Cannons (highlighted) have swapped places. Horses start on the back rank next to the Chariots; Cannons start two ranks in front of them.',
    vi: 'Cẩn thận: đây không phải thế bày quân ban đầu. Mã và Pháo của bên Đỏ (được tô sáng) đã đổi chỗ cho nhau. Mã đứng ở hàng cuối, cạnh Xe; Pháo đứng phía trước Mã hai hàng.',
  },
  'b01l2-04.prompt': {
    en: 'One of your Horses is missing. Tap the point where it starts: on your back rank, between the Chariot and the Elephant on your right.',
    vi: 'Một quân Mã của bạn bị thiếu. Chạm vào điểm Mã đứng lúc đầu: ở hàng cuối của bạn, giữa Xe và Tượng bên tay phải.',
  },
  'b01l2-04.expl': {
    en: 'Each Horse starts next to a Chariot in a corner: the second point from the edge on your back rank.',
    vi: 'Mỗi quân Mã bắt đầu cạnh quân Xe ở góc: điểm thứ hai tính từ mép, ở hàng cuối của bạn.',
  },
  'b01l2-05.prompt': {
    en: 'You play Black. Your Cannon on the right is missing. Tap the point where it starts: on your third rank, in front of the Horse on your right.',
    vi: 'Bạn cầm quân Đen. Quân Pháo bên tay phải của bạn bị thiếu. Chạm vào điểm Pháo đứng lúc đầu: ở hàng thứ ba của bạn, phía trước quân Mã bên tay phải.',
  },
  'b01l2-05.expl': {
    en: 'Cannons start on the third rank, on the same files as the Horses, with one empty point between them.',
    vi: 'Pháo bắt đầu ở hàng thứ ba, cùng cột với Mã, giữa chúng có một điểm trống.',
  },
  'b01l2-06.prompt': {
    en: 'One piece of your army is not on its starting point. Tap that piece.',
    vi: 'Một quân của bạn không đứng ở vị trí ban đầu. Chạm vào quân đó.',
  },
  'b01l2-06.expl': {
    en: 'The Elephant on the middle file has left its starting point: Elephants start on the back rank, between the Horse and the Advisor.',
    vi: 'Quân Tượng ở cột giữa đã rời vị trí ban đầu: Tượng bắt đầu ở hàng cuối, giữa Mã và Sĩ.',
  },
  'b01l2-07.prompt': {
    en: 'Each side has made one move. Which statements are true? Tick all of them.',
    vi: 'Mỗi bên đã đi một nước. Những câu nào đúng? Hãy chọn tất cả.',
  },
  'b01l2-07.a.t': { en: 'Red made the first move of this game', vi: 'Bên Đỏ đi nước đầu tiên của ván này' },
  'b01l2-07.a': { en: 'Right: Red always moves first.', vi: 'Đúng: bên Đỏ luôn đi trước.' },
  'b01l2-07.b.t': { en: 'It is Red’s turn again, because the sides take turns', vi: 'Lại đến lượt bên Đỏ, vì hai bên lần lượt đi' },
  'b01l2-07.b': { en: 'Right: Red, then Black, then Red again: one move each.', vi: 'Đúng: Đỏ, rồi Đen, rồi lại Đỏ: mỗi bên một nước.' },
  'b01l2-07.c.t': { en: 'Black moved first, because Black’s army is at the top', vi: 'Bên Đen đi trước, vì quân Đen ở phía trên' },
  'b01l2-07.c': {
    en: 'No: where the armies are drawn does not matter. Red moves first in every game.',
    vi: 'Không: quân nào được vẽ ở đâu không quan trọng. Bên Đỏ đi trước trong mọi ván.',
  },
  'b01l2-07.d.t': { en: 'Red may now make two moves in a row', vi: 'Bây giờ bên Đỏ được đi hai nước liền' },
  'b01l2-07.d': {
    en: 'No: nobody ever moves twice in a row. After Red’s move, Black moves.',
    vi: 'Không: không ai được đi hai nước liền. Sau nước của Đỏ là đến lượt Đen.',
  },
  'b01l2-08.prompt': {
    en: 'One piece of your army is not on its starting point. Tap the point where it should stand.',
    vi: 'Một quân của bạn không đứng ở vị trí ban đầu. Chạm vào điểm mà quân đó phải đứng.',
  },
  'b01l2-08.expl': {
    en: 'The Horse has jumped out onto your third rank. It starts on your back rank, next to the Chariot in the corner.',
    vi: 'Quân Mã đã nhảy ra hàng thứ ba của bạn. Mã bắt đầu ở hàng cuối của bạn, cạnh quân Xe ở góc.',
  },
  'b01l3-01.text': {
    en: 'Checkmate. Black’s General is in check from the Chariot on the top edge, and every point it could step to is covered by a Chariot. Nothing can block or take the attacker. The game ends here, with Red the winner: the General is never actually captured.',
    vi: 'Chiếu bí. Tướng Đen bị quân Xe ở mép trên chiếu, và mọi điểm Tướng có thể bước tới đều bị quân Xe khống chế. Không quân nào cản hay bắt được quân đang chiếu. Ván cờ kết thúc tại đây, bên Đỏ thắng: Tướng không bao giờ thật sự bị bắt.',
  },
  'b01l3-02.text': {
    en: 'Only check: the Chariot attacks Black’s General, but without the second Chariot the General can step down to a free point (highlighted). A General in check must get out of it at once, and then the game goes on.',
    vi: 'Chỉ là chiếu: quân Xe chiếu Tướng Đen, nhưng khi không có quân Xe thứ hai, Tướng có thể bước xuống một điểm trống (được tô sáng). Tướng bị chiếu phải thoát ngay, rồi ván cờ tiếp tục.',
  },
  'b01l3-03.text': {
    en: 'Stalemate. Black is to move and is not in check, but has no legal move: both points the General could step to are covered, one by the Chariot and the other by the Soldier. In Xiangqi a side with no legal move loses, so Red wins (in Western chess this would be a draw). Games can still be drawn in other ways, for example by agreement; you will meet those rules later.',
    vi: 'Hết nước đi. Đến lượt Đen, Đen không bị chiếu nhưng không còn nước đi hợp lệ nào: cả hai điểm Tướng có thể bước tới đều bị khống chế, một điểm bởi quân Xe, điểm kia bởi quân Tốt. Trong cờ tướng, bên hết nước đi sẽ thua, nên bên Đỏ thắng (trong cờ vua đây sẽ là hòa). Ván cờ vẫn có thể hòa theo những cách khác, chẳng hạn khi hai bên đồng ý hòa; bạn sẽ học các luật đó sau.',
  },
  'b01l3-04.prompt': {
    en: 'Red moves the Chariot from the bottom left corner all the way up to the top edge, giving check. Black’s General then has no free point, and nothing can block or take the Chariot. What happens?',
    vi: 'Bên Đỏ đưa quân Xe từ góc dưới bên trái lên tận mép trên, chiếu Tướng. Khi đó Tướng Đen không còn điểm trống nào để thoát, và không quân nào cản hay bắt được quân Xe. Điều gì xảy ra?',
  },
  'b01l3-04.a.t': { en: 'Checkmate: Red wins at once', vi: 'Chiếu bí: bên Đỏ thắng ngay' },
  'b01l3-04.a': {
    en: 'Right: checkmate ends the game on the spot. Nobody captures the General.',
    vi: 'Đúng: chiếu bí kết thúc ván cờ ngay lập tức. Không ai bắt Tướng cả.',
  },
  'b01l3-04.b.t': { en: 'Red must still capture the General on the next move', vi: 'Bên Đỏ vẫn phải bắt Tướng ở nước tiếp theo' },
  'b01l3-04.b': {
    en: 'No: the game is already over. The General is never captured; checkmate is the win.',
    vi: 'Không: ván cờ đã kết thúc. Tướng không bao giờ bị bắt; chiếu bí chính là chiến thắng.',
  },
  'b01l3-04.c.t': { en: 'The game goes on until Black’s General is taken', vi: 'Ván cờ tiếp tục cho tới khi Tướng Đen bị bắt' },
  'b01l3-04.c': {
    en: 'No: a game is never played until the General is taken. Once it cannot escape check, the game ends.',
    vi: 'Không: ván cờ không bao giờ kéo dài tới lúc bắt Tướng. Khi Tướng không thoát được chiếu, ván cờ kết thúc.',
  },
  'b01l3-05.prompt': {
    en: 'Red’s Chariot is giving check to your General. What does that mean for you?',
    vi: 'Quân Xe của Đỏ đang chiếu Tướng của bạn. Điều đó có nghĩa gì với bạn?',
  },
  'b01l3-05.a.t': { en: 'I must get out of check with this move; then the game goes on', vi: 'Tôi phải thoát chiếu ngay ở nước này; sau đó ván cờ tiếp tục' },
  'b01l3-05.a': {
    en: 'Right: your General can step aside to a free point, so this is check, not checkmate.',
    vi: 'Đúng: Tướng của bạn có thể bước sang một điểm trống, nên đây là chiếu chứ không phải chiếu bí.',
  },
  'b01l3-05.b.t': { en: 'I have lost: Red will capture my General next', vi: 'Tôi đã thua: Đỏ sẽ bắt Tướng của tôi ở nước sau' },
  'b01l3-05.b': {
    en: 'No: a check is not the end, and the General is never captured. Here your General can escape.',
    vi: 'Không: bị chiếu chưa phải là kết thúc, và Tướng không bao giờ bị bắt. Ở đây Tướng của bạn thoát được.',
  },
  'b01l3-05.c.t': { en: 'The game is over: an attacked General has lost', vi: 'Ván cờ đã kết thúc: Tướng bị tấn công là thua' },
  'b01l3-05.c': {
    en: 'No: the game ends only when the General cannot get out of check. Here it can.',
    vi: 'Không: ván cờ chỉ kết thúc khi Tướng không thể thoát chiếu. Ở đây Tướng thoát được.',
  },
  'b01l3-06.prompt': {
    en: 'Red moves the Chariot across to the middle file. Black is then not in check, but has no legal move. What is the result?',
    vi: 'Bên Đỏ đưa quân Xe sang cột giữa. Khi đó bên Đen không bị chiếu nhưng không còn nước đi hợp lệ nào. Kết quả là gì?',
  },
  'b01l3-06.a.t': { en: 'Red wins: a side with no legal move loses', vi: 'Bên Đỏ thắng: bên hết nước đi thì thua' },
  'b01l3-06.a': {
    en: 'Right: Black’s General has no free point and Black has no other piece, so Black loses.',
    vi: 'Đúng: Tướng Đen không còn điểm trống nào và bên Đen không có quân nào khác, nên bên Đen thua.',
  },
  'b01l3-06.b.t': { en: 'A draw, because nobody can win', vi: 'Hòa, vì không bên nào thắng được' },
  'b01l3-06.b': {
    en: 'No: that is the Western chess rule. In Xiangqi the side that cannot move loses.',
    vi: 'Không: đó là luật cờ vua. Trong cờ tướng, bên không còn nước đi sẽ thua.',
  },
  'b01l3-06.c.t': { en: 'Black passes, and Red moves again', vi: 'Bên Đen bỏ lượt, và bên Đỏ đi tiếp' },
  'b01l3-06.c': {
    en: 'No: there is no passing. A side that has no legal move on its turn has lost.',
    vi: 'Không: không có chuyện bỏ lượt. Bên nào đến lượt mà không còn nước đi hợp lệ là thua.',
  },
  'b01l3-07.prompt': {
    en: 'Which of these Red moves win the game at once? Tick all of them.',
    vi: 'Những nước nào dưới đây của bên Đỏ thắng ván cờ ngay lập tức? Hãy chọn tất cả.',
  },
  'b01l3-07.a.t': { en: 'Chariot up to the top edge, giving check', vi: 'Xe lên mép trên, chiếu Tướng' },
  'b01l3-07.a': {
    en: 'Right: checkmate. The General is in check along the top edge, and every point it could step to is covered.',
    vi: 'Đúng: chiếu bí. Tướng bị chiếu theo mép trên, và mọi điểm Tướng có thể bước tới đều bị khống chế.',
  },
  'b01l3-07.b.t': { en: 'Chariot across to the middle file, no check', vi: 'Xe sang cột giữa, không chiếu' },
  'b01l3-07.b': {
    en: 'Right: Black is not in check but has no legal move, and that loses in Xiangqi.',
    vi: 'Đúng: bên Đen không bị chiếu nhưng hết nước đi, và trong cờ tướng như thế là thua.',
  },
  'b01l3-07.c.t': { en: 'Chariot next to the General, giving check', vi: 'Xe đến sát Tướng, chiếu Tướng' },
  'b01l3-07.c': {
    en: 'No: the General simply takes the unprotected Chariot. Giving check is not winning.',
    vi: 'Không: Tướng chỉ việc bắt quân Xe không được bảo vệ. Chiếu Tướng chưa phải là thắng.',
  },
  'b01l3-07.d.t': { en: 'Chariot to the General’s file, giving check', vi: 'Xe sang cột của Tướng, chiếu Tướng' },
  'b01l3-07.d': {
    en: 'No: the General steps aside to a free point and the game goes on. A check only wins if there is no escape.',
    vi: 'Không: Tướng bước sang một điểm trống và ván cờ tiếp tục. Chiếu chỉ thắng khi Tướng không còn đường thoát.',
  },
  'b01l3-08.prompt': {
    en: 'Which of these moves win the game at once? Tick all of them.',
    vi: 'Những nước nào dưới đây thắng ván cờ ngay lập tức? Hãy chọn tất cả.',
  },
  'b01l3-08.a.t': { en: 'Chariot across to the middle file', vi: 'Xe sang cột giữa' },
  'b01l3-08.a': {
    en: 'Right: Red is not in check but has no legal move. The General’s free point is covered, and the Horse cannot move without leaving its General in check. Red loses.',
    vi: 'Đúng: bên Đỏ không bị chiếu nhưng hết nước đi. Điểm trống của Tướng bị khống chế, còn quân Mã không thể đi vì sẽ để Tướng bị chiếu. Bên Đỏ thua.',
  },
  'b01l3-08.b.t': { en: 'Chariot forward to the far edge, giving check', vi: 'Xe tiến tới mép bên kia, chiếu Tướng' },
  'b01l3-08.b': {
    en: 'Right: checkmate. The Chariot checks along Red’s back edge; the General cannot step along that edge, and its own Horse fills the only other point and cannot leave it.',
    vi: 'Đúng: chiếu bí. Quân Xe chiếu theo mép cuối của bên Đỏ; Tướng không bước dọc mép đó được, còn quân Mã của nó chiếm điểm còn lại và không thể rời đi.',
  },
  'b01l3-08.c.t': { en: 'Horse takes Red’s Horse', vi: 'Mã bắt Mã của Đỏ' },
  'b01l3-08.c': {
    en: 'No: you win a piece, but Red’s General can still move, so the game goes on. Taking pieces is not the goal.',
    vi: 'Không: bạn được một quân, nhưng Tướng Đỏ vẫn còn nước đi nên ván cờ tiếp tục. Bắt quân không phải là mục tiêu.',
  },
  'b01l3-08.d.t': { en: 'Horse jumps forward, giving check', vi: 'Mã nhảy lên, chiếu Tướng' },
  'b01l3-08.d': {
    en: 'No: the General steps aside and the game goes on. Check alone does not win.',
    vi: 'Không: Tướng bước sang bên và ván cờ tiếp tục. Chỉ chiếu thôi thì chưa thắng.',
  },
  'b01l4-01.text': {
    en: 'Each side numbers the files 1 to 9 from its own right. Red’s numbers run along the bottom edge, Black’s along the top. The highlighted file is Red’s file 2, but for Black the same file is file 8. Red’s file 1 is Black’s file 9.',
    vi: 'Mỗi bên đánh số các cột từ 1 đến 9, tính từ bên tay phải của mình. Số của bên Đỏ chạy dọc mép dưới, số của bên Đen chạy dọc mép trên. Cột được tô sáng là cột 2 của bên Đỏ, nhưng với bên Đen thì chính cột đó là cột 8. Cột 1 của bên Đỏ là cột 9 của bên Đen.',
  },
  'b01l4-02.text': {
    en: 'Now you sit on Black’s side. Your file numbers run along the bottom edge, counted from your right. The Cannon with the dots stands on your file 8, and Black’s C8=5 moves it across to your file 5. Reading the move with Red’s numbers would point at your other Cannon.',
    vi: 'Bây giờ bạn ngồi phía bên Đen. Số cột của bạn chạy dọc mép dưới, tính từ bên tay phải của bạn. Quân Pháo có các chấm đứng ở cột 8 của bạn, và nước P8-5 của bên Đen đưa nó sang cột 5 của bạn. Nếu đọc nước đi theo số của bên Đỏ, bạn sẽ nhầm sang quân Pháo còn lại.',
  },
  'b01l4-03.text': {
    en: 'How to read a move: piece letter, its file, a sign, a number. C2=5 means the Cannon on file 2 moves across (=) to file 5; the dots show where this Cannon can go. + means forward and - means back. For the General, Chariot, Cannon and Soldier the number after + or - counts ranks: C2+3 goes 3 points forward. For the Horse, Elephant and Advisor it is the file they land on: H2+3 lands on file 3.',
    vi: 'Cách đọc một nước đi: chữ cái của quân, cột của quân đó, một dấu, một con số. P2-5 nghĩa là quân Pháo ở cột 2 đi ngang (bình, dấu -) sang cột 5; các chấm cho thấy quân Pháo này đi được tới đâu. Dấu . là tiến (tấn), dấu / là thoái. Với Tướng, Xe, Pháo và Tốt, con số sau dấu tiến hoặc thoái là số hàng đi được: P2.3 tiến 3 điểm. Với Mã, Tượng và Sĩ, đó là cột mà quân đi tới: M2.3 đến cột 3.',
  },
  'b01l4-04.prompt': {
    en: 'Play C2=5: the Cannon on your file 2 moves across to file 5. The target point is marked.',
    vi: 'Hãy đi P2-5: quân Pháo ở cột 2 của bạn đi ngang sang cột 5. Điểm đến đã được đánh dấu.',
  },
  'b01l4-04.expl': {
    en: 'C2=5, the Central Cannon: your Cannon now aims down the middle file at the opponent’s central Soldier.',
    vi: 'P2-5, Pháo đầu: quân Pháo của bạn giờ nhắm thẳng theo cột giữa vào Tốt đầu của đối phương.',
  },
  'b01l4-05.prompt': {
    en: 'You play Black. Play H2+3: the Horse on your file 2 moves forward and lands on your file 3. The target point is marked.',
    vi: 'Bạn cầm quân Đen. Hãy đi M2.3: quân Mã ở cột 2 của bạn tiến lên và đến cột 3 của bạn. Điểm đến đã được đánh dấu.',
  },
  'b01l4-05.expl': {
    en: 'Your file 2 is counted from your own right, at the bottom of the turned board. For a Horse, the number after + is the file it lands on, not a count of steps.',
    vi: 'Cột 2 của bạn được tính từ bên tay phải của bạn, ở mép dưới của bàn cờ đã xoay. Với quân Mã, con số sau dấu tiến là cột mà nó đi tới, không phải số bước.',
  },
  'b01l4-06.prompt': { en: 'Read the move and play it: H2+3.', vi: 'Đọc nước đi rồi đi đúng nước đó: M2.3.' },
  'b01l4-06.hint': {
    en: 'Find file 2 among your numbers at the bottom edge. The Horse there moves forward and lands on file 3.',
    vi: 'Tìm cột 2 trong dãy số của bạn ở mép dưới. Quân Mã ở đó tiến lên và đến cột 3.',
  },
  'b01l4-06.r.target': { en: 'Right: the Horse on file 2 jumped forward to file 3.', vi: 'Đúng: quân Mã ở cột 2 đã nhảy lên cột 3.' },
  'b01l4-06.purpose': {
    en: 'H2+3 develops the Horse beside your Central Cannon, where it protects your central Soldier.',
    vi: 'M2.3 đưa quân Mã ra cạnh Pháo đầu của bạn, nơi nó bảo vệ Tốt đầu.',
  },
  'b01l4-06.key': {
    en: 'Black often answers with a Horse move of its own, H2+3, counted from Black’s side.',
    vi: 'Bên Đen thường đáp lại bằng một nước Mã, M2.3, tính theo phía bên Đen.',
  },
  'b01l4-06.error': {
    en: 'That is a different move. Count the files from your own right, not from the left.',
    vi: 'Đó là một nước khác. Hãy đếm cột từ bên tay phải của bạn, không phải từ bên trái.',
  },
  'b01l4-06.tempt': {
    en: 'That Horse stands on your file 8: you counted from the left. File 2 is the second file from your right.',
    vi: 'Quân Mã đó đứng ở cột 8 của bạn: bạn đã đếm từ bên trái. Cột 2 là cột thứ hai tính từ bên phải.',
  },
  'b01l4-07.prompt': { en: 'You play Black. Read the move and play it: C8=5.', vi: 'Bạn cầm quân Đen. Đọc nước đi rồi đi đúng nước đó: P8-5.' },
  'b01l4-07.hint': {
    en: 'Use your own numbers, along the bottom edge: file 8 is the second file from your left.',
    vi: 'Dùng số của chính bạn, dọc mép dưới: cột 8 là cột thứ hai tính từ bên trái của bạn.',
  },
  'b01l4-07.r.target': {
    en: 'Right: your Cannon on file 8 moved across to the middle file.',
    vi: 'Đúng: quân Pháo ở cột 8 của bạn đã đi ngang sang cột giữa.',
  },
  'b01l4-07.purpose': {
    en: 'C8=5 puts your Cannon on the middle file, aiming at Red’s central Soldier.',
    vi: 'P8-5 đưa quân Pháo của bạn vào cột giữa, nhắm vào Tốt đầu của bên Đỏ.',
  },
  'b01l4-07.key': {
    en: 'Red usually answers with H2+3, guarding the central Soldier with a Horse.',
    vi: 'Bên Đỏ thường đáp lại bằng M2.3, dùng Mã bảo vệ Tốt đầu.',
  },
  'b01l4-07.error': {
    en: 'Read the file number from your own side: as Black, your files are counted from your right, not from Red’s.',
    vi: 'Đọc số cột từ phía của bạn: khi cầm quân Đen, cột được tính từ bên tay phải của bạn, không phải của bên Đỏ.',
  },
  'b01l4-07.tempt': {
    en: 'That Cannon is on your file 2. You read the number from Red’s side: Red’s file 8 is your file 2.',
    vi: 'Quân Pháo đó ở cột 2 của bạn. Bạn đã đọc số theo phía bên Đỏ: cột 8 của bên Đỏ là cột 2 của bạn.',
  },
  'b01l4-08.prompt': { en: 'Play E3+5.', vi: 'Hãy đi T3.5.' },
  'b01l4-08.hint': { en: 'The Elephant on your file 3 moves forward to file 5.', vi: 'Quân Tượng ở cột 3 của bạn tiến lên cột 5.' },
  'b01l4-08.r.target': {
    en: 'Right: the Elephant on file 3 stepped up to the middle of your side.',
    vi: 'Đúng: quân Tượng ở cột 3 đã tiến lên điểm giữa phần sân của bạn.',
  },
  'b01l4-08.purpose': {
    en: 'E3+5 brings the Elephant to the middle, where it guards the front of your General.',
    vi: 'T3.5 đưa quân Tượng vào giữa, nơi nó che chắn phía trước Tướng của bạn.',
  },
  'b01l4-08.key': { en: 'Black can now bring out a Chariot along its back rank with R9=8.', vi: 'Bây giờ bên Đen có thể đưa Xe ra theo hàng cuối bằng X9-8.' },
  'b01l4-08.error': {
    en: 'Both Elephants can reach the same point: check which file the written move starts from, counted from your right.',
    vi: 'Cả hai quân Tượng đều đến được cùng một điểm: hãy xem nước được ghi bắt đầu từ cột nào, tính từ bên tay phải của bạn.',
  },
  'b01l4-08.tempt': {
    en: 'That is the Elephant on your file 7. The written move starts from file 3, counted from your right.',
    vi: 'Đó là quân Tượng ở cột 7 của bạn. Nước được ghi bắt đầu từ cột 3, tính từ bên tay phải của bạn.',
  },
  'b01l4-09.prompt': { en: 'Play P7+1.', vi: 'Hãy đi B7.1.' },
  'b01l4-09.r.target': { en: 'Right: the Soldier on your file 7 stepped forward.', vi: 'Đúng: quân Tốt ở cột 7 của bạn đã tiến một bước.' },
  'b01l4-09.purpose': {
    en: 'P7+1 clears the point in front of your Horse, so it has a way forward later.',
    vi: 'B7.1 dọn điểm phía trước quân Mã của bạn, để sau này nó có lối tiến lên.',
  },
  'b01l4-09.key': {
    en: 'Red often answers by bringing out its other Horse with H8+7.',
    vi: 'Bên Đỏ thường đáp lại bằng cách đưa quân Mã còn lại ra với M8.7.',
  },
  'b01l4-09.error': {
    en: 'As Black, count the files from your own right, then find the Soldier on that file.',
    vi: 'Khi cầm quân Đen, hãy đếm cột từ bên tay phải của bạn, rồi tìm quân Tốt trên cột đó.',
  },
  'b01l4-09.tempt': {
    en: 'That Soldier is on your file 3. You counted with Red’s numbers: Red’s file 7 is your file 3.',
    vi: 'Quân Tốt đó ở cột 3 của bạn. Bạn đã đếm theo số của bên Đỏ: cột 7 của bên Đỏ là cột 3 của bạn.',
  },
  'b01-c01.prompt': { en: 'Tap the centre point of your palace.', vi: 'Chạm vào điểm chính giữa cung của bạn.' },
  'b01-c01.expl': {
    en: 'The centre of your palace is where the diagonals of the X cross, just in front of your General.',
    vi: 'Điểm giữa cung của bạn là nơi hai đường chéo chữ X cắt nhau, ngay trước mặt Tướng của bạn.',
  },
  'b01-c02.prompt': { en: 'Tap all 9 points of your palace.', vi: 'Chạm vào cả 9 điểm trong cung của bạn.' },
  'b01-c02.expl': {
    en: 'Your palace: the 3 × 3 points around your General, on your back three ranks.',
    vi: 'Cung của bạn: 3 × 3 điểm quanh Tướng của bạn, ở ba hàng cuối của bạn.',
  },
  'b01-c03.prompt': { en: 'Which pieces are stopped by the river?', vi: 'Những quân nào bị con sông chặn lại?' },
  'b01-c03.a.t': { en: 'The Elephants', vi: 'Tượng' },
  'b01-c03.a': {
    en: 'Right: the river stops only the Elephants. (The General and Advisors never reach it either, but that is because they must stay in their palace.)',
    vi: 'Đúng: con sông chỉ chặn Tượng. (Tướng và Sĩ cũng không bao giờ tới sông, nhưng đó là vì chúng phải ở trong cung.)',
  },
  'b01-c03.b.t': { en: 'The Soldiers', vi: 'Tốt' },
  'b01-c03.b': {
    en: 'No: Soldiers do cross, and gain a sideways move once they have.',
    vi: 'Không: Tốt được qua sông, và sau khi qua sông còn được đi ngang.',
  },
  'b01-c03.c.t': { en: 'The Chariots and Horses', vi: 'Xe và Mã' },
  'b01-c03.c': { en: 'No: Chariots and Horses cross the river freely.', vi: 'Không: Xe và Mã qua sông tự do.' },
  'b01-c03.d.t': { en: 'Every piece: the river is a wall', vi: 'Mọi quân: con sông là bức tường' },
  'b01-c03.d': {
    en: 'No: the river stops only the Elephants; Chariots, Horses, Cannons and Soldiers all cross it.',
    vi: 'Không: con sông chỉ chặn Tượng; Xe, Mã, Pháo và Tốt đều qua sông được.',
  },
  'b01-c04.prompt': {
    en: 'Tap the front left corner of your palace (the corner nearer the river, on your left).',
    vi: 'Chạm vào góc trước bên trái của cung bạn (góc gần sông hơn, ở bên tay trái của bạn).',
  },
  'b01-c04.expl': {
    en: 'The front corners of a palace are on its rank nearest the river; your left one is this point.',
    vi: 'Hai góc trước của cung nằm ở hàng gần sông nhất; góc bên trái của bạn là điểm này.',
  },
  'b01-c05.prompt': {
    en: 'One piece is missing from your army. Tap the point where it starts.',
    vi: 'Quân của bạn thiếu một quân. Chạm vào điểm mà quân đó đứng lúc đầu.',
  },
  'b01-c05.expl': { en: 'A Chariot is missing: Chariots start in the corners of the back rank.', vi: 'Thiếu một quân Xe: Xe bắt đầu ở hai góc của hàng cuối.' },
  'b01-c06.prompt': {
    en: 'One piece of your army is not on its starting point. Tap that piece.',
    vi: 'Một quân của bạn không đứng ở vị trí ban đầu. Chạm vào quân đó.',
  },
  'b01-c06.expl': {
    en: 'The Advisor in the centre of your palace has moved: Advisors start on the back rank, either side of the General.',
    vi: 'Quân Sĩ ở giữa cung của bạn đã di chuyển: Sĩ bắt đầu ở hàng cuối, hai bên Tướng.',
  },
  'b01-c07.prompt': { en: 'Which statements are true? Tick all of them.', vi: 'Những câu nào đúng? Hãy chọn tất cả.' },
  'b01-c07.a.t': { en: 'Red always makes the first move of a game', vi: 'Bên Đỏ luôn đi nước đầu tiên của ván cờ' },
  'b01-c07.a': { en: 'Right: every game starts with a Red move.', vi: 'Đúng: mọi ván cờ đều bắt đầu bằng một nước của bên Đỏ.' },
  'b01-c07.b.t': { en: 'After each Red move, Black makes exactly one move', vi: 'Sau mỗi nước của Đỏ, Đen đi đúng một nước' },
  'b01-c07.b': { en: 'Right: the sides take turns, one move each.', vi: 'Đúng: hai bên lần lượt đi, mỗi bên một nước.' },
  'b01-c07.c.t': { en: 'Black moves first if the players agree', vi: 'Bên Đen đi trước nếu hai người đồng ý' },
  'b01-c07.c': { en: 'No: in Xiangqi Red always moves first.', vi: 'Không: trong cờ tướng bên Đỏ luôn đi trước.' },
  'b01-c07.d.t': { en: 'A side that is behind may make two moves in a row', vi: 'Bên đang bị kém thế được đi hai nước liền' },
  'b01-c07.d': { en: 'No: nobody ever moves twice in a row.', vi: 'Không: không ai được đi hai nước liền.' },
  'b01-c08.prompt': {
    en: 'One piece is missing from your army. Tap the point where it starts.',
    vi: 'Quân của bạn thiếu một quân. Chạm vào điểm mà quân đó đứng lúc đầu.',
  },
  'b01-c08.expl': {
    en: 'An Elephant is missing: Elephants start on the back rank, between the Horse and the Advisor.',
    vi: 'Thiếu một quân Tượng: Tượng bắt đầu ở hàng cuối, giữa Mã và Sĩ.',
  },
  'b01-c09.prompt': {
    en: 'Red moves the Chariot along the bottom edge to the file of Black’s General, giving check. Black’s General then has no free point, and nothing can block or take the Chariot. What happens?',
    vi: 'Bên Đỏ đưa quân Xe theo mép dưới sang cột của Tướng Đen, chiếu Tướng. Khi đó Tướng Đen không còn điểm trống nào, và không quân nào cản hay bắt được quân Xe. Điều gì xảy ra?',
  },
  'b01-c09.a.t': { en: 'Checkmate: Red wins at once', vi: 'Chiếu bí: bên Đỏ thắng ngay' },
  'b01-c09.a': { en: 'Right: the General cannot escape the check, so the game is over.', vi: 'Đúng: Tướng không thoát được chiếu, nên ván cờ kết thúc.' },
  'b01-c09.b.t': { en: 'The game goes on until Red captures the General', vi: 'Ván cờ tiếp tục cho tới khi Đỏ bắt được Tướng' },
  'b01-c09.b': { en: 'No: the General is never captured. The game ends at checkmate.', vi: 'Không: Tướng không bao giờ bị bắt. Ván cờ kết thúc khi chiếu bí.' },
  'b01-c09.c.t': { en: 'Black must give up the General, then the game ends', vi: 'Bên Đen phải nộp Tướng, rồi ván cờ mới kết thúc' },
  'b01-c09.c': {
    en: 'No: nothing is given up or captured. Checkmate itself ends the game.',
    vi: 'Không: không có quân nào bị nộp hay bị bắt. Chính chiếu bí kết thúc ván cờ.',
  },
  'b01-c10.prompt': {
    en: 'Red moves the Chariot one point towards the middle. Black is then not in check, but has no legal move. What is the result?',
    vi: 'Bên Đỏ đưa quân Xe một điểm về phía giữa. Khi đó bên Đen không bị chiếu nhưng không còn nước đi hợp lệ nào. Kết quả là gì?',
  },
  'b01-c10.a.t': { en: 'Red wins', vi: 'Bên Đỏ thắng' },
  'b01-c10.a': { en: 'Right: a side that has no legal move on its turn loses.', vi: 'Đúng: bên nào đến lượt mà hết nước đi hợp lệ thì thua.' },
  'b01-c10.b.t': { en: 'A draw', vi: 'Hòa' },
  'b01-c10.b': {
    en: 'No: in Xiangqi, unlike Western chess, having no legal move is a loss.',
    vi: 'Không: khác với cờ vua, trong cờ tướng hết nước đi là thua.',
  },
  'b01-c10.c.t': { en: 'Nobody wins yet: Black passes and the game goes on', vi: 'Chưa ai thắng: bên Đen bỏ lượt và ván cờ tiếp tục' },
  'b01-c10.c': {
    en: 'No: there is no passing. Having no legal move on your turn is a loss, not a pause.',
    vi: 'Không: không có chuyện bỏ lượt. Đến lượt mà hết nước đi hợp lệ là thua, không phải tạm dừng.',
  },
  'b01-c11.prompt': { en: 'What is the situation for your General?', vi: 'Tướng của bạn đang ở tình thế nào?' },
  'b01-c11.a.t': { en: 'Check: I must answer it, and the game goes on', vi: 'Bị chiếu: tôi phải thoát chiếu, rồi ván cờ tiếp tục' },
  'b01-c11.a': { en: 'Right: your General has one free point to step to.', vi: 'Đúng: Tướng của bạn còn một điểm trống để bước tới.' },
  'b01-c11.b.t': { en: 'Checkmate: Red will capture my General next', vi: 'Chiếu bí: Đỏ sẽ bắt Tướng của tôi ở nước sau' },
  'b01-c11.b': {
    en: 'No: the General can still escape, and in any case it is never captured.',
    vi: 'Không: Tướng vẫn thoát được, và dù sao Tướng cũng không bao giờ bị bắt.',
  },
  'b01-c11.c.t': { en: 'The game is over: Red wins because my General is attacked', vi: 'Ván cờ đã kết thúc: Đỏ thắng vì Tướng của tôi bị tấn công' },
  'b01-c11.c': {
    en: 'No: an attacked General only has to get out of check, and yours can.',
    vi: 'Không: Tướng bị tấn công chỉ cần thoát chiếu, và Tướng của bạn thoát được.',
  },
  'b01-c12.prompt': { en: 'Which statements are true? Tick all of them.', vi: 'Những câu nào đúng? Hãy chọn tất cả.' },
  'b01-c12.a.t': { en: 'Checkmating the opponent’s General wins the game', vi: 'Chiếu bí Tướng đối phương là thắng ván cờ' },
  'b01-c12.a': { en: 'Right: checkmate ends the game.', vi: 'Đúng: chiếu bí kết thúc ván cờ.' },
  'b01-c12.b.t': { en: 'A side that has no legal move on its turn loses', vi: 'Bên nào đến lượt mà hết nước đi hợp lệ thì thua' },
  'b01-c12.b': { en: 'Right: even when it is not in check.', vi: 'Đúng: kể cả khi không bị chiếu.' },
  'b01-c12.c.t': { en: 'The game is won by capturing the General', vi: 'Thắng ván cờ bằng cách bắt Tướng' },
  'b01-c12.c': {
    en: 'No: the game ends at checkmate, before the General could ever be captured.',
    vi: 'Không: ván cờ kết thúc khi chiếu bí, trước khi Tướng có thể bị bắt.',
  },
  'b01-c12.d.t': { en: 'A side with no legal move that is not in check gets a draw', vi: 'Bên hết nước đi mà không bị chiếu thì được hòa' },
  'b01-c12.d': { en: 'No: that is the Western chess rule; in Xiangqi it loses.', vi: 'Không: đó là luật cờ vua; trong cờ tướng như thế là thua.' },
  'b01-c13.prompt': { en: 'Play H8+7.', vi: 'Hãy đi M8.7.' },
  'b01-c13.r.target': { en: 'Right: the Horse on file 8 jumped to file 7.', vi: 'Đúng: quân Mã ở cột 8 đã nhảy sang cột 7.' },
  'b01-c13.purpose': { en: 'H8+7 develops the Horse on your left towards the centre.', vi: 'M8.7 đưa quân Mã bên trái của bạn ra phía trung tâm.' },
  'b01-c13.key': { en: 'Black can answer with H2+3, developing a Horse of its own.', vi: 'Bên Đen có thể đáp lại bằng M2.3, đưa quân Mã của mình ra.' },
  'b01-c13.error': { en: 'Count the files from your own right before you choose the piece.', vi: 'Hãy đếm cột từ bên tay phải của bạn trước khi chọn quân.' },
  'b01-c13.tempt': { en: 'That Horse is on your file 2: you counted from the left.', vi: 'Quân Mã đó ở cột 2 của bạn: bạn đã đếm từ bên trái.' },
  'b01-c14.prompt': { en: 'Play C2=5.', vi: 'Hãy đi P2-5.' },
  'b01-c14.r.target': { en: 'Right: your Cannon on file 2 moved across to file 5.', vi: 'Đúng: quân Pháo ở cột 2 của bạn đã đi ngang sang cột 5.' },
  'b01-c14.purpose': {
    en: 'C2=5 puts your Cannon on the middle file, facing Red’s central Soldier.',
    vi: 'P2-5 đưa quân Pháo của bạn vào cột giữa, đối diện Tốt đầu của bên Đỏ.',
  },
  'b01-c14.key': {
    en: 'Red can answer with H8+7, guarding the centre with its other Horse.',
    vi: 'Bên Đỏ có thể đáp lại bằng M8.7, dùng quân Mã còn lại giữ trung tâm.',
  },
  'b01-c14.error': {
    en: 'As Black, count the files from your own right, along the bottom edge.',
    vi: 'Khi cầm quân Đen, hãy đếm cột từ bên tay phải của bạn, dọc mép dưới.',
  },
  'b01-c14.tempt': { en: 'That Cannon is on your file 8: you used Red’s numbers.', vi: 'Quân Pháo đó ở cột 8 của bạn: bạn đã dùng số của bên Đỏ.' },
  'b01-c15.prompt': { en: 'Play R9+1.', vi: 'Hãy đi X9.1.' },
  'b01-c15.r.target': { en: 'Right: the Chariot on file 9 moved one point forward.', vi: 'Đúng: quân Xe ở cột 9 đã tiến một điểm.' },
  'b01-c15.purpose': {
    en: 'R9+1 lifts the Chariot out of the corner, so it can swing across your second rank.',
    vi: 'X9.1 đưa quân Xe ra khỏi góc để nó có thể chạy ngang theo hàng thứ hai của bạn.',
  },
  'b01-c15.key': { en: 'Black can lift a Chariot the same way with R1+1.', vi: 'Bên Đen có thể đưa Xe ra theo cách tương tự với X1.1.' },
  'b01-c15.error': {
    en: 'File 9 is the one furthest to your left; count from your right.',
    vi: 'Cột 9 là cột xa nhất về bên trái của bạn; hãy đếm từ bên phải.',
  },
  'b01-c15.tempt': { en: 'That is your file 1, the right-hand corner.', vi: 'Đó là cột 1 của bạn, ở góc bên phải.' },
  'b01-c16.prompt': { en: 'Play H8+7.', vi: 'Hãy đi M8.7.' },
  'b01-c16.r.target': { en: 'Right: your Horse on file 8 jumped forward to file 7.', vi: 'Đúng: quân Mã ở cột 8 của bạn đã nhảy lên cột 7.' },
  'b01-c16.purpose': { en: 'H8+7 develops your Horse towards the centre.', vi: 'M8.7 đưa quân Mã của bạn ra phía trung tâm.' },
  'b01-c16.key': { en: 'Red can develop a Horse too, for example with H8+7.', vi: 'Bên Đỏ cũng có thể đưa Mã ra, chẳng hạn M8.7.' },
  'b01-c16.error': {
    en: 'As Black, your file numbers run along the bottom edge, counted from your right.',
    vi: 'Khi cầm quân Đen, số cột của bạn chạy dọc mép dưới, tính từ bên phải.',
  },
  'b01-c16.tempt': {
    en: 'That Horse is on your file 2: you read the numbers from Red’s side.',
    vi: 'Quân Mã đó ở cột 2 của bạn: bạn đã đọc số theo phía bên Đỏ.',
  },

  // ---------- New course: b02 "General, Advisors and Elephants" (S3.1.b; lessons b02l1–b02l3 + check pool b02-check) ----------
  'b02.title': { en: 'General, Advisors and Elephants', vi: 'Tướng, Sĩ và Tượng' },
  'b02.desc': {
    en: 'How the palace pieces move, why the two Generals may never face each other, and the Elephant’s eye and river limit.',
    vi: 'Cách các quân trong cung di chuyển, vì sao hai Tướng không bao giờ được đối mặt, mắt Tượng và giới hạn sông của Tượng.',
  },
  'b02l1.title': { en: 'The General in its palace', vi: 'Tướng trong cung' },
  'b02l2.title': { en: 'Facing Generals', vi: 'Lộ mặt Tướng' },
  'b02l3.title': { en: 'Advisors and Elephants', vi: 'Sĩ và Tượng' },
  'b02.r.notgeneral': {
    en: 'That move does not use your General, so it takes no point away from the other General.',
    vi: 'Nước đó không dùng Tướng của bạn, nên không lấy đi điểm nào của Tướng bên kia.',
  },
  'b02l1-01.text': {
    en: 'The General moves one point at a time along the lines: forward, back, left or right, never diagonally. The diagonal lines in the palace are for the Advisors. The General never leaves its palace. The dots show its four points here.',
    vi: 'Tướng đi từng điểm một theo các đường kẻ: tiến, lùi, sang trái hoặc sang phải, không bao giờ đi chéo. Các đường chéo trong cung là đường của Sĩ. Tướng không bao giờ rời cung. Các chấm cho thấy bốn điểm của Tướng ở đây.',
  },
  'b02l1-02.text': {
    en: 'A piece captures by moving onto an enemy piece. The General captures the same way it moves: here it could take the Soldier beside it.',
    vi: 'Quân cờ ăn quân bằng cách đi vào điểm có quân đối phương. Tướng ăn quân giống như cách nó đi: ở đây Tướng có thể ăn quân Tốt bên cạnh.',
  },
  'b02l1-03.text': {
    en: 'Never step onto a point the enemy attacks. Black’s Chariot controls its whole file, so the point on that file beside your General is missing from the dots.',
    vi: 'Không bao giờ bước vào điểm bị đối phương tấn công. Xe Đen khống chế cả cột của nó, nên điểm trên cột đó cạnh Tướng của bạn không có chấm.',
  },
  'b02l1-04.prompt': {
    en: 'Tap every point your General can move to. It may not leave the palace.',
    vi: 'Chạm vào mọi điểm Tướng của bạn có thể đi tới. Tướng không được ra khỏi cung.',
  },
  'b02l1-04.expl': {
    en: 'Forward would leave the palace, so your General has three points: back, left and right.',
    vi: 'Tiến lên sẽ ra khỏi cung, nên Tướng của bạn có ba điểm: lùi, sang trái và sang phải.',
  },
  'b02l1-05.prompt': {
    en: 'Your General is in check from a Chariot. Move it to the only safe point.',
    vi: 'Tướng của bạn bị Xe chiếu. Hãy đưa Tướng tới điểm an toàn duy nhất.',
  },
  'b02l1-05.expl': {
    en: 'The point to the left is safe. Forward and back stay on the Chariot’s file, and the point to the right is covered by the other Chariot.',
    vi: 'Điểm bên trái là an toàn. Tiến hay lùi vẫn nằm trên cột của quân Xe, còn điểm bên phải bị quân Xe kia khống chế.',
  },
  'b02l1-06.prompt': { en: 'Capture the Soldier with your General.', vi: 'Dùng Tướng ăn quân Tốt.' },
  'b02l1-06.expl': {
    en: 'The General captures by stepping onto the enemy piece, one point along a line.',
    vi: 'Tướng ăn quân bằng cách bước vào điểm có quân đối phương, một điểm theo đường kẻ.',
  },
  'b02l1-06.purpose': {
    en: 'Your General takes the Soldier that has walked into your palace, and nothing protects it.',
    vi: 'Tướng của bạn ăn quân Tốt đã vào cung, và không quân nào bảo vệ nó.',
  },
  'b02l1-06.key': {
    en: 'Black has no piece that can take back, and the Soldier on the middle file still stands between the Generals.',
    vi: 'Bên Đen không có quân nào ăn lại được, và quân Tốt trên cột giữa vẫn đứng giữa hai Tướng.',
  },
  'b02l1-06.error': {
    en: 'Look for the enemy piece one point from your General along a line, with nothing protecting it.',
    vi: 'Hãy tìm quân đối phương cách Tướng của bạn một điểm theo đường kẻ, không được quân nào bảo vệ.',
  },
  'b02l1-06.tempt': {
    en: 'That only steps back: the free Soldier stays in your palace.',
    vi: 'Nước đó chỉ lùi lại: quân Tốt không được bảo vệ vẫn nằm trong cung của bạn.',
  },
  'b02l1-07.prompt': {
    en: 'Your General is in a corner of the palace. Can it step diagonally to the palace centre?',
    vi: 'Tướng của bạn đang ở một góc cung. Tướng có thể đi chéo vào điểm giữa cung không?',
  },
  'b02l1-07.a.t': { en: 'No: the General moves only along the lines, never diagonally', vi: 'Không: Tướng chỉ đi theo đường kẻ, không bao giờ đi chéo' },
  'b02l1-07.a': {
    en: 'Right: from the corner your General can only step along the edges of the palace.',
    vi: 'Đúng: từ góc cung, Tướng của bạn chỉ bước được dọc theo cạnh cung.',
  },
  'b02l1-07.b.t': { en: 'Yes: inside the palace it may follow the diagonal lines', vi: 'Có: trong cung Tướng được đi theo các đường chéo' },
  'b02l1-07.b': {
    en: 'No: the diagonal lines are for the Advisors. The General never moves diagonally.',
    vi: 'Không: các đường chéo là đường của Sĩ. Tướng không bao giờ đi chéo.',
  },
  'b02l1-07.c.t': { en: 'Yes, as long as the centre point is empty', vi: 'Có, miễn là điểm giữa cung còn trống' },
  'b02l1-07.c': {
    en: 'No: an empty point does not help. A diagonal step is never a General move.',
    vi: 'Không: điểm trống cũng không giúp được. Bước chéo không bao giờ là nước đi của Tướng.',
  },
  'b02l1-08.prompt': { en: 'Tap every point your General can move to.', vi: 'Chạm vào mọi điểm Tướng của bạn có thể đi tới.' },
  'b02l1-08.expl': {
    en: 'Your General can step forward or back along the middle file. Of the two points to the sides, one is covered by Red’s Chariot and the other holds your own Horse.',
    vi: 'Tướng của bạn có thể tiến hoặc lùi theo cột giữa. Trong hai điểm hai bên, một điểm bị Xe Đỏ khống chế, điểm kia có quân Mã của bạn.',
  },
  'b02l2-01.text': {
    en: 'The two Generals may never face each other on the same file with nothing between them. Stepping to the marked point would create that face-off, so the move is illegal. The rule forbids the move that opens the face-off, whichever General would then be attacked.',
    vi: 'Hai Tướng không bao giờ được đối mặt trên cùng một cột mà không có quân nào ở giữa (lộ mặt Tướng). Bước tới điểm được đánh dấu sẽ gây ra điều đó, nên nước đi này không hợp lệ. Luật cấm chính nước đi làm lộ mặt Tướng, dù Tướng nào khi đó bị tấn công.',
  },
  'b02l2-02.text': {
    en: 'A piece standing alone between the two Generals is stuck there: if it left the file, the Generals would face each other. This Horse has no legal move at all.',
    vi: 'Quân duy nhất đứng giữa hai Tướng bị kẹt lại ở đó: nếu nó rời khỏi cột, hai Tướng sẽ đối mặt. Quân Mã này không đi được nước nào.',
  },
  'b02l2-03.text': {
    en: 'You play Black. Red’s General stands on an open file, so the point on that file beside your General (highlighted) is forbidden: stepping there would face Red’s General. Your General can use the other three points. A General on an open file takes points away from the enemy General.',
    vi: 'Bạn cầm quân Đen. Tướng Đỏ đứng trên một cột trống, nên điểm trên cột đó cạnh Tướng của bạn (được tô sáng) bị cấm: bước vào đó sẽ lộ mặt Tướng. Tướng của bạn dùng được ba điểm còn lại. Tướng đứng trên cột trống sẽ lấy đi các điểm của Tướng đối phương.',
  },
  'b02l2-04.prompt': {
    en: 'Tap every point your General can move to. Remember: it may not face Black’s General.',
    vi: 'Chạm vào mọi điểm Tướng của bạn có thể đi tới. Nhớ rằng: Tướng không được đối mặt với Tướng Đen.',
  },
  'b02l2-04.expl': {
    en: 'Stepping onto the middle file would face Black’s General with nothing between, so only the two points along your own file are legal.',
    vi: 'Bước vào cột giữa sẽ đối mặt với Tướng Đen mà không có quân nào ở giữa, nên chỉ hai điểm trên cột của bạn là hợp lệ.',
  },
  'b02l2-05.prompt': {
    en: 'You play Black. Tap every point your General can move to. It may not face Red’s General.',
    vi: 'Bạn cầm quân Đen. Chạm vào mọi điểm Tướng của bạn có thể đi tới. Tướng không được đối mặt với Tướng Đỏ.',
  },
  'b02l2-05.expl': {
    en: 'Stepping onto the middle file would put your General face to face with Red’s General, so only the two points along your own file remain.',
    vi: 'Bước vào cột giữa sẽ khiến Tướng của bạn đối mặt với Tướng Đỏ, nên chỉ còn hai điểm trên cột của bạn.',
  },
  'b02l2-06.prompt': {
    en: 'Your Cannon is the only piece between the two Generals. Can it move off the middle file?',
    vi: 'Quân Pháo của bạn là quân duy nhất đứng giữa hai Tướng. Pháo có thể rời khỏi cột giữa không?',
  },
  'b02l2-06.a.t': {
    en: 'No: that would leave the Generals facing, and the move that opens the file is the illegal one',
    vi: 'Không: như thế hai Tướng sẽ đối mặt, và nước làm mở cột chính là nước không hợp lệ',
  },
  'b02l2-06.a': {
    en: 'Right: the Cannon may move up or down the middle file, but never off it.',
    vi: 'Đúng: quân Pháo được đi lên hoặc xuống trên cột giữa, nhưng không được rời khỏi cột.',
  },
  'b02l2-06.b.t': { en: 'Yes: only Black’s General would be in danger, so Red may do it', vi: 'Có: chỉ Tướng Đen gặp nguy hiểm, nên bên Đỏ được đi' },
  'b02l2-06.b': {
    en: 'No: the rule is about the move. Whoever would open the face-off may not make that move.',
    vi: 'Không: luật nói về nước đi. Bên nào làm lộ mặt Tướng thì không được đi nước đó.',
  },
  'b02l2-06.c.t': { en: 'Yes: Black would then simply have to move its General', vi: 'Có: khi đó bên Đen chỉ việc di chuyển Tướng của mình' },
  'b02l2-06.c': {
    en: 'No: the face-off is never allowed to happen, not even for one move.',
    vi: 'Không: lộ mặt Tướng không bao giờ được phép xảy ra, dù chỉ trong một nước.',
  },
  'b02l2-07.prompt': {
    en: 'Move your General so that it takes a point away from Black’s General.',
    vi: 'Hãy đi Tướng của bạn sao cho nó lấy đi một điểm của Tướng Đen.',
  },
  'b02l2-07.hint': {
    en: 'Black’s General could step onto the middle file. Put your General on that file first.',
    vi: 'Tướng Đen có thể bước vào cột giữa. Hãy đưa Tướng của bạn vào cột đó trước.',
  },
  'b02l2-07.r.target': { en: 'Right: your General now watches the whole middle file.', vi: 'Đúng: Tướng của bạn giờ khống chế cả cột giữa.' },
  'b02l2-07.purpose': {
    en: 'On the open middle file your General forbids Black’s General to step onto it.',
    vi: 'Trên cột giữa trống, Tướng của bạn cấm Tướng Đen bước vào cột đó.',
  },
  'b02l2-07.key': { en: 'Black’s General keeps only the two points along its own file.', vi: 'Tướng Đen chỉ còn hai điểm trên cột của nó.' },
  'b02l2-07.error': {
    en: 'Look at the points Black’s General can reach, and find one your General could watch along an open file.',
    vi: 'Hãy xem các điểm Tướng Đen có thể đi tới, rồi tìm một điểm mà Tướng của bạn có thể khống chế theo một cột trống.',
  },
  'b02l2-07.tempt': {
    en: 'Your General moves along its own file, which Black’s General cannot reach in one step: it takes nothing away.',
    vi: 'Tướng của bạn đi trên cột của mình, nơi Tướng Đen không thể tới trong một bước: nó không lấy đi điểm nào.',
  },
  'b02l2-08.prompt': {
    en: 'You play Black. Move your General so that it takes a point away from Red’s General.',
    vi: 'Bạn cầm quân Đen. Hãy đi Tướng của bạn sao cho nó lấy đi một điểm của Tướng Đỏ.',
  },
  'b02l2-08.hint': {
    en: 'Red’s General could step onto the middle file. Put your General on that file first.',
    vi: 'Tướng Đỏ có thể bước vào cột giữa. Hãy đưa Tướng của bạn vào cột đó trước.',
  },
  'b02l2-08.r.target': { en: 'Right: your General now watches the whole middle file.', vi: 'Đúng: Tướng của bạn giờ khống chế cả cột giữa.' },
  'b02l2-08.purpose': {
    en: 'On the open middle file your General forbids Red’s General to step onto it.',
    vi: 'Trên cột giữa trống, Tướng của bạn cấm Tướng Đỏ bước vào cột đó.',
  },
  'b02l2-08.key': { en: 'Red’s General is left with the two points along its own file.', vi: 'Tướng Đỏ chỉ còn hai điểm trên cột của nó.' },
  'b02l2-08.error': {
    en: 'Look at the points Red’s General can reach, and find one your General could watch along an open file.',
    vi: 'Hãy xem các điểm Tướng Đỏ có thể đi tới, rồi tìm một điểm mà Tướng của bạn có thể khống chế theo một cột trống.',
  },
  'b02l2-08.tempt': {
    en: 'Your General stays on its own file, which Red’s General cannot reach in one step: it takes nothing away.',
    vi: 'Tướng của bạn vẫn ở trên cột của mình, nơi Tướng Đỏ không thể tới trong một bước: nó không lấy đi điểm nào.',
  },
  'b02l3-01.text': {
    en: 'The Advisor moves one point diagonally along the palace’s diagonal lines, and never leaves the palace. From the centre it can reach all four corners.',
    vi: 'Sĩ đi chéo một điểm theo các đường chéo của cung, và không bao giờ rời cung. Từ điểm giữa cung, Sĩ đi được tới cả bốn góc.',
  },
  'b02l3-02.text': {
    en: 'The Elephant moves exactly two points diagonally, as if across the corner of a big square. It never crosses the river, so it has only seven points, all on its own side. From the middle point here it can reach four of them.',
    vi: 'Tượng đi chéo đúng hai điểm, như đi qua góc của một ô vuông lớn. Tượng không bao giờ qua sông, nên chỉ có bảy điểm, tất cả đều ở phần sân bên mình. Từ điểm giữa ở đây, Tượng đi được tới bốn điểm trong số đó.',
  },
  'b02l3-03.text': {
    en: 'The point in the middle of an Elephant move is its “eye”. If any piece stands on it (highlighted), the Elephant cannot move that way: it never jumps over a piece.',
    vi: 'Điểm ở giữa đường đi của Tượng gọi là “mắt Tượng”. Nếu có quân nào đứng ở đó (được tô sáng), Tượng không đi được hướng đó: Tượng không bao giờ nhảy qua quân khác.',
  },
  'b02l3-04.prompt': { en: 'Tap every point the Advisor can move to.', vi: 'Chạm vào mọi điểm Sĩ có thể đi tới.' },
  'b02l3-04.expl': {
    en: 'Three corners of the palace are free; the fourth holds your own General.',
    vi: 'Ba góc cung còn trống; góc thứ tư có Tướng của bạn.',
  },
  'b02l3-05.prompt': { en: 'Tap every point the Elephant can move to.', vi: 'Chạm vào mọi điểm Tượng có thể đi tới.' },
  'b02l3-05.expl': {
    en: 'From its starting point the Elephant can go two points diagonally forward, to either side.',
    vi: 'Từ vị trí ban đầu, Tượng có thể tiến chéo hai điểm về một trong hai phía.',
  },
  'b02l3-06.prompt': {
    en: 'Two of the Elephant’s eyes are blocked. Tap every point it can still reach.',
    vi: 'Hai mắt Tượng bị cản. Chạm vào mọi điểm Tượng vẫn đi tới được.',
  },
  'b02l3-06.expl': {
    en: 'Black’s Soldiers stand on two eyes, so only the other two moves remain.',
    vi: 'Hai quân Tốt Đen đứng trên hai mắt Tượng, nên chỉ còn hai nước đi kia.',
  },
  'b02l3-07.prompt': {
    en: 'You play Black. Watch the eyes, and tap every point your Elephant can reach.',
    vi: 'Bạn cầm quân Đen. Hãy để ý mắt Tượng, rồi chạm vào mọi điểm Tượng của bạn đi tới được.',
  },
  'b02l3-07.expl': {
    en: 'Red’s Soldiers block two eyes, so your Elephant has two moves left.',
    vi: 'Hai quân Tốt Đỏ cản hai mắt Tượng, nên Tượng của bạn còn hai nước đi.',
  },
  'b02l3-08.prompt': {
    en: 'Your Elephant stands at the river. Can it move two points diagonally forward, across the river?',
    vi: 'Quân Tượng của bạn đứng sát sông. Tượng có thể tiến chéo hai điểm, qua sông không?',
  },
  'b02l3-08.a.t': { en: 'No: an Elephant never crosses the river', vi: 'Không: Tượng không bao giờ qua sông' },
  'b02l3-08.a': { en: 'Right: your Elephant can only move back, to the two points behind it.', vi: 'Đúng: Tượng của bạn chỉ có thể lùi về hai điểm phía sau.' },
  'b02l3-08.b.t': { en: 'Yes: its eye is free', vi: 'Có: mắt Tượng còn trống' },
  'b02l3-08.b': {
    en: 'No: a free eye does not matter here. The river stops the Elephant.',
    vi: 'Không: mắt Tượng trống cũng không có tác dụng ở đây. Con sông chặn Tượng lại.',
  },
  'b02l3-08.c.t': { en: 'Yes, but only to capture the Soldier there', vi: 'Có, nhưng chỉ để ăn quân Tốt ở đó' },
  'b02l3-08.c': {
    en: 'No: not even to capture. The Elephant stays on its own side of the river.',
    vi: 'Không: kể cả để ăn quân. Tượng luôn ở phần sân bên mình.',
  },
  'b02l3-09.prompt': { en: 'Which of these moves are legal here? Tick all of them.', vi: 'Những nước nào dưới đây hợp lệ trong thế cờ này? Hãy chọn tất cả.' },
  'b02l3-09.a.t': { en: 'An Advisor steps from its corner to the palace centre', vi: 'Một quân Sĩ bước từ góc vào điểm giữa cung' },
  'b02l3-09.a': {
    en: 'Right: the Advisor moves one point diagonally inside the palace, and the centre is empty.',
    vi: 'Đúng: Sĩ đi chéo một điểm trong cung, và điểm giữa cung đang trống.',
  },
  'b02l3-09.b.t': { en: 'The Elephant whose eye your Cannon blocks moves over the Cannon', vi: 'Quân Tượng bị Pháo của bạn cản mắt đi qua quân Pháo' },
  'b02l3-09.b': {
    en: 'No: the Cannon stands on that Elephant’s eye, and an Elephant never jumps.',
    vi: 'Không: quân Pháo đứng trên mắt của Tượng đó, và Tượng không bao giờ nhảy qua quân khác.',
  },
  'b02l3-09.c.t': { en: 'Your General steps one point diagonally', vi: 'Tướng của bạn bước chéo một điểm' },
  'b02l3-09.c': { en: 'No: the General moves only along the lines, never diagonally.', vi: 'Không: Tướng chỉ đi theo đường kẻ, không bao giờ đi chéo.' },
  'b02l3-09.d.t': { en: 'The other Elephant moves two points diagonally toward the centre', vi: 'Quân Tượng còn lại đi chéo hai điểm về phía giữa' },
  'b02l3-09.d': { en: 'Right: its eye is empty, so the Elephant can make that move.', vi: 'Đúng: mắt Tượng trống, nên Tượng đi được nước đó.' },
  'b02-c01.prompt': { en: 'Tap every point your General can move to.', vi: 'Chạm vào mọi điểm Tướng của bạn có thể đi tới.' },
  'b02-c01.expl': {
    en: 'Forward and back along your file are free; the point to the left is covered by Black’s Chariot, and the point to the right is outside the palace.',
    vi: 'Tiến và lùi trên cột của bạn đều trống; điểm bên trái bị Xe Đen khống chế, còn điểm bên phải nằm ngoài cung.',
  },
  'b02-c02.prompt': { en: 'Tap every point your General can move to.', vi: 'Chạm vào mọi điểm Tướng của bạn có thể đi tới.' },
  'b02-c02.expl': {
    en: 'Forward and one side are outside the palace, and the other side is covered by Red’s Chariot: only the point behind your General is left.',
    vi: 'Phía trước và một bên nằm ngoài cung, bên còn lại bị Xe Đỏ khống chế: chỉ còn điểm phía sau Tướng của bạn.',
  },
  'b02-c04.prompt': {
    en: 'Your General is in check. Tap every point it can move to.',
    vi: 'Tướng của bạn đang bị chiếu. Chạm vào mọi điểm Tướng có thể đi tới.',
  },
  'b02-c04.expl': {
    en: 'Along its file the Chariot still attacks, and one side is outside the palace: only the point toward the centre is safe.',
    vi: 'Trên cột của Tướng, quân Xe vẫn tấn công, còn một bên nằm ngoài cung: chỉ điểm về phía giữa là an toàn.',
  },
  'b02-c05.prompt': { en: 'Find the best capture.', vi: 'Hãy tìm nước ăn quân tốt nhất.' },
  'b02-c05.expl': { en: 'Your General takes the Horse beside it, which nothing protects.', vi: 'Tướng của bạn ăn quân Mã bên cạnh, quân không được bảo vệ.' },
  'b02-c05.purpose': { en: 'Your General wins a Horse for free.', vi: 'Tướng của bạn ăn không một quân Mã.' },
  'b02-c05.key': { en: 'Red has nothing that can take back.', vi: 'Bên Đỏ không có quân nào ăn lại được.' },
  'b02-c05.error': {
    en: 'Look for an enemy piece one point from your General, with nothing protecting it.',
    vi: 'Hãy tìm quân đối phương cách Tướng của bạn một điểm, không được quân nào bảo vệ.',
  },
  'b02-c05.tempt': {
    en: 'That steps away and leaves the free Horse in your palace.',
    vi: 'Nước đó bước đi chỗ khác và để quân Mã không được bảo vệ ở lại trong cung của bạn.',
  },
  'b02-c06.prompt': { en: 'Tap every point your General can move to.', vi: 'Chạm vào mọi điểm Tướng của bạn có thể đi tới.' },
  'b02-c06.expl': {
    en: 'Stepping onto the middle file would face Black’s General, and the other points are outside the palace: your General can only step back.',
    vi: 'Bước vào cột giữa sẽ lộ mặt Tướng Đen, các điểm khác nằm ngoài cung: Tướng của bạn chỉ có thể lùi.',
  },
  'b02-c07.prompt': { en: 'Tap every point your General can move to.', vi: 'Chạm vào mọi điểm Tướng của bạn có thể đi tới.' },
  'b02-c07.expl': {
    en: 'Your own Advisor holds the point behind, and the middle file would face Red’s General: only the point in front is left.',
    vi: 'Quân Sĩ của bạn chiếm điểm phía sau, còn cột giữa sẽ lộ mặt Tướng Đỏ: chỉ còn điểm phía trước.',
  },
  'b02-c09.prompt': {
    en: 'Move your General so that it takes a point away from Red’s General.',
    vi: 'Hãy đi Tướng của bạn sao cho nó lấy đi một điểm của Tướng Đỏ.',
  },
  'b02-c09.r.target': { en: 'Right: your General now watches the open middle file.', vi: 'Đúng: Tướng của bạn giờ khống chế cột giữa trống.' },
  'b02-c09.purpose': { en: 'Red’s General may no longer step onto the middle file.', vi: 'Tướng Đỏ không còn được bước vào cột giữa.' },
  'b02-c09.key': { en: 'Red’s General can now only step forward along its own file.', vi: 'Giờ Tướng Đỏ chỉ có thể tiến trên cột của nó.' },
  'b02-c09.error': {
    en: 'Find a point Red’s General could reach that your General can watch along an open file.',
    vi: 'Hãy tìm một điểm Tướng Đỏ có thể tới mà Tướng của bạn khống chế được theo một cột trống.',
  },
  'b02-c09.tempt': { en: 'That only steps back along your own file: it takes nothing away.', vi: 'Nước đó chỉ lùi trên cột của bạn: không lấy đi điểm nào.' },
  'b02-c10.prompt': {
    en: 'Move your General so that it takes a point away from Black’s General.',
    vi: 'Hãy đi Tướng của bạn sao cho nó lấy đi một điểm của Tướng Đen.',
  },
  'b02-c10.r.target': { en: 'Right: your General now watches the open middle file.', vi: 'Đúng: Tướng của bạn giờ khống chế cột giữa trống.' },
  'b02-c10.purpose': { en: 'Black’s General may no longer step onto the middle file.', vi: 'Tướng Đen không còn được bước vào cột giữa.' },
  'b02-c10.key': { en: 'Black’s General can now only step forward along its own file.', vi: 'Giờ Tướng Đen chỉ có thể tiến trên cột của nó.' },
  'b02-c10.error': {
    en: 'Find a point Black’s General could reach that your General can watch along an open file.',
    vi: 'Hãy tìm một điểm Tướng Đen có thể tới mà Tướng của bạn khống chế được theo một cột trống.',
  },
  'b02-c10.tempt': { en: 'That only steps back along your own file: it takes nothing away.', vi: 'Nước đó chỉ lùi trên cột của bạn: không lấy đi điểm nào.' },
  'b02-c11.prompt': { en: 'Tap every point the Advisor can move to.', vi: 'Chạm vào mọi điểm Sĩ có thể đi tới.' },
  'b02-c11.expl': {
    en: 'From a front corner of the palace the Advisor has only one diagonal: back to the centre.',
    vi: 'Từ một góc trước của cung, Sĩ chỉ có một đường chéo: lùi về điểm giữa cung.',
  },
  'b02-c13.prompt': { en: 'Tap every point the Elephant can move to.', vi: 'Chạm vào mọi điểm Tượng có thể đi tới.' },
  'b02-c13.expl': {
    en: 'Your Cannon stands on the eye of the forward move, so only the move back is left.',
    vi: 'Quân Pháo của bạn đứng trên mắt của nước tiến, nên chỉ còn nước lùi.',
  },
  'b02-c14.prompt': { en: 'Tap every point your Elephant can move to.', vi: 'Chạm vào mọi điểm Tượng của bạn có thể đi tới.' },
  'b02-c14.expl': {
    en: 'Your Cannon stands on one eye, so only the other move is left.',
    vi: 'Quân Pháo của bạn đứng trên một mắt Tượng, nên chỉ còn nước đi kia.',
  },
  'b02-c16.prompt': {
    en: 'Can your Elephant move two points diagonally toward the middle of your side?',
    vi: 'Tượng của bạn có thể đi chéo hai điểm về phía giữa phần sân của bạn không?',
  },
  'b02-c16.a.t': { en: 'No: a piece stands on its eye', vi: 'Không: có quân đứng trên mắt Tượng' },
  'b02-c16.a': {
    en: 'Right: your Horse blocks the eye, and the Elephant cannot jump.',
    vi: 'Đúng: quân Mã của bạn cản mắt Tượng, và Tượng không nhảy qua được.',
  },
  'b02-c16.b.t': { en: 'Yes: an Elephant jumps over a piece in its way', vi: 'Có: Tượng nhảy qua quân cản đường' },
  'b02-c16.b': {
    en: 'No: an Elephant never jumps; a piece on the eye blocks that move.',
    vi: 'Không: Tượng không bao giờ nhảy; quân trên mắt Tượng chặn nước đi đó.',
  },
  'b02-c16.c.t': { en: 'Yes: your own piece on the eye does not count', vi: 'Có: quân của mình trên mắt Tượng thì không tính' },
  'b02-c16.c': { en: 'No: any piece on the eye blocks it, your own included.', vi: 'Không: quân nào đứng trên mắt Tượng cũng cản, kể cả quân của bạn.' },
  'b02-c03.prompt': { en: 'Which statements about the General are true? Tick all of them.', vi: 'Những câu nào về quân Tướng là đúng? Hãy chọn tất cả.' },
  'b02-c03.a.t': { en: 'It moves one point at a time along a line', vi: 'Tướng đi từng điểm một theo đường kẻ' },
  'b02-c03.a': { en: 'Right: one point forward, back, left or right.', vi: 'Đúng: một điểm tiến, lùi, sang trái hoặc sang phải.' },
  'b02-c03.b.t': { en: 'Inside the palace it may also move along the diagonal lines', vi: 'Trong cung Tướng cũng được đi theo các đường chéo' },
  'b02-c03.b': {
    en: 'No: the diagonal lines are for the Advisors; the General never moves diagonally.',
    vi: 'Không: các đường chéo là của Sĩ; Tướng không bao giờ đi chéo.',
  },
  'b02-c03.c.t': { en: 'It may never leave its palace', vi: 'Tướng không bao giờ được rời cung' },
  'b02-c03.c': { en: 'Right: every General move stays inside the palace.', vi: 'Đúng: mọi nước đi của Tướng đều ở trong cung.' },
  'b02-c08.prompt': { en: 'Can your Soldier step sideways?', vi: 'Quân Tốt của bạn có thể đi ngang không?' },
  'b02-c08.a.t': { en: 'No: leaving its file would leave the two Generals facing each other', vi: 'Không: rời khỏi cột sẽ khiến hai Tướng đối mặt nhau' },
  'b02-c08.a': {
    en: 'Right: the Soldier is the only piece between the Generals, so it may only step forward along its file.',
    vi: 'Đúng: quân Tốt là quân duy nhất giữa hai Tướng, nên nó chỉ được tiến trên cột của mình.',
  },
  'b02-c08.b.t': { en: 'Yes: it would be Black’s General that is exposed', vi: 'Có: khi đó Tướng Đen mới là bên bị lộ' },
  'b02-c08.b': {
    en: 'No: the move that opens the face-off is illegal, whichever General it exposes.',
    vi: 'Không: nước làm lộ mặt Tướng là không hợp lệ, dù nó để lộ Tướng nào.',
  },
  'b02-c08.c.t': { en: 'Yes: Black would then have to move its General aside', vi: 'Có: khi đó bên Đen phải đưa Tướng sang bên' },
  'b02-c08.c': { en: 'No: the face-off may never happen, not even for one move.', vi: 'Không: lộ mặt Tướng không bao giờ được xảy ra, dù chỉ trong một nước.' },
  'b02-c12.prompt': { en: 'Tap every point your Advisor can move to.', vi: 'Chạm vào mọi điểm Sĩ của bạn có thể đi tới.' },
  'b02-c12.expl': {
    en: 'From a back corner of the palace the Advisor has a single diagonal, to the centre.',
    vi: 'Từ một góc sau của cung, Sĩ chỉ có một đường chéo, vào điểm giữa cung.',
  },
  'b02-c15.prompt': { en: 'Tap every point your Elephant can move to.', vi: 'Chạm vào mọi điểm Tượng của bạn có thể đi tới.' },
  'b02-c15.expl': {
    en: 'At the river the Elephant cannot go forward, and your Horse blocks one of the two moves back: one point is left.',
    vi: 'Ở sát sông, Tượng không thể tiến, còn quân Mã của bạn cản một trong hai nước lùi: chỉ còn một điểm.',
  },

  // ---------- New course: b03 "Chariot and Horse" (S3.1.c; lessons b03l1–b03l3 + check pool b03-check) ----------
  'b03.title': { en: 'Chariot and Horse', vi: 'Xe và Mã' },
  'b03.desc': {
    en: 'How the Chariot and the Horse move and capture, the Horse’s leg, and which enemy pieces they attack.',
    vi: 'Cách Xe và Mã đi và ăn quân, chân Mã, và những quân đối phương mà chúng tấn công.',
  },
  'b03l1.title': { en: 'The Chariot', vi: 'Quân Xe' },
  'b03l2.title': { en: 'The Horse and its leg', vi: 'Quân Mã và chân Mã' },
  'b03l3.title': { en: 'What can they take?', vi: 'Xe và Mã ăn được quân nào?' },
  'b03l1-01.text': {
    en: 'The Chariot moves any number of points in a straight line, along a file or a rank, until something is in the way. It is the strongest piece.',
    vi: 'Xe đi thẳng bao nhiêu điểm cũng được, theo cột hoặc theo hàng, cho tới khi gặp vật cản. Đây là quân mạnh nhất.',
  },
  'b03l1-02.text': {
    en: 'A Chariot’s line ends at the first piece it meets. An enemy piece there can be captured, like the Soldier and the Horse here; your own piece stops it one point before, like your Elephant. The Chariot never jumps over anything.',
    vi: 'Đường đi của Xe dừng ở quân đầu tiên nó gặp. Nếu đó là quân đối phương thì Xe ăn được, như quân Tốt và quân Mã ở đây; nếu là quân của mình thì Xe dừng trước một điểm, như quân Tượng của bạn. Xe không bao giờ nhảy qua quân nào.',
  },
  'b03l1-03.prompt': {
    en: 'Tap every point the Chariot can move to. It cannot pass your own pieces.',
    vi: 'Chạm vào mọi điểm Xe có thể đi tới. Xe không đi xuyên qua quân của mình.',
  },
  'b03l1-03.expl': {
    en: 'Up the file your own Soldier stops it after two points; along the back rank your General stops it.',
    vi: 'Trên cột, quân Tốt của bạn chặn Xe sau hai điểm; trên hàng cuối, Tướng của bạn chặn Xe lại.',
  },
  'b03l1-04.prompt': {
    en: 'You play Black. Tap every point your Chariot can move to. It stops before your own pieces.',
    vi: 'Bạn cầm quân Đen. Chạm vào mọi điểm Xe của bạn có thể đi tới. Xe dừng trước quân của mình.',
  },
  'b03l1-04.expl': {
    en: 'Forward, your own Soldier stops it after two points; along the back rank your General stops it after two points.',
    vi: 'Phía trước, quân Tốt của bạn chặn Xe sau hai điểm; trên hàng cuối, Tướng của bạn chặn Xe sau hai điểm.',
  },
  'b03l1-05.prompt': { en: 'Capture the Cannon with your Chariot.', vi: 'Dùng Xe ăn quân Pháo.' },
  'b03l1-05.expl': { en: 'The Chariot slides up the open file and takes the Cannon.', vi: 'Xe đi thẳng lên theo cột trống và ăn quân Pháo.' },
  'b03l1-05.purpose': { en: 'Your Chariot wins a Cannon that nothing protects.', vi: 'Xe của bạn ăn được quân Pháo không được bảo vệ.' },
  'b03l1-05.key': { en: 'Black has nothing left that can take back.', vi: 'Bên Đen không còn quân nào ăn lại được.' },
  'b03l1-05.error': {
    en: 'Look along your Chariot’s file for an enemy piece with nothing in between.',
    vi: 'Hãy nhìn dọc cột của Xe để tìm quân đối phương mà ở giữa không có quân nào.',
  },
  'b03l1-05.tempt': {
    en: 'That stops one point short, and the Cannon stays on the board.',
    vi: 'Nước đó dừng thiếu một điểm, và quân Pháo vẫn còn trên bàn cờ.',
  },
  'b03l1-06.prompt': {
    en: 'Can your Chariot capture the Red Horse ahead of it on the same file?',
    vi: 'Xe của bạn có ăn được quân Mã Đỏ ở phía trước trên cùng cột không?',
  },
  'b03l1-06.a.t': {
    en: 'No: your own Horse is in the way, and a Chariot never jumps',
    vi: 'Không: quân Mã của bạn cản đường, và Xe không bao giờ nhảy qua quân',
  },
  'b03l1-06.a': { en: 'Right: the Chariot’s line ends just before your own Horse.', vi: 'Đúng: đường đi của Xe dừng ngay trước quân Mã của bạn.' },
  'b03l1-06.b.t': { en: 'Yes: a Chariot may jump over its own pieces', vi: 'Có: Xe được nhảy qua quân của mình' },
  'b03l1-06.b': {
    en: 'No: a Chariot never jumps, over your pieces or the enemy’s.',
    vi: 'Không: Xe không bao giờ nhảy qua quân, dù là quân mình hay quân đối phương.',
  },
  'b03l1-06.c.t': { en: 'Yes: a Chariot can move any distance along its file', vi: 'Có: Xe đi bao xa cũng được trên cột của nó' },
  'b03l1-06.c': {
    en: 'No: any distance only until the first piece. Here that is your own Horse.',
    vi: 'Không: bao xa cũng chỉ tới quân đầu tiên. Ở đây đó là quân Mã của bạn.',
  },
  'b03l1-07.prompt': { en: 'Find the best capture.', vi: 'Hãy tìm nước ăn quân tốt nhất.' },
  'b03l1-07.expl': {
    en: 'Along the rank the Horse is free; up the file the Soldier is protected by Black’s Chariot behind it.',
    vi: 'Trên hàng ngang, quân Mã không được bảo vệ; trên cột, quân Tốt được Xe Đen phía sau bảo vệ.',
  },
  'b03l1-07.purpose': { en: 'Your Chariot wins a Horse for nothing.', vi: 'Xe của bạn ăn không một quân Mã.' },
  'b03l1-07.key': { en: 'Nothing can take back on that point.', vi: 'Không quân nào ăn lại được ở điểm đó.' },
  'b03l1-07.error': { en: 'Before you capture, check what protects the target.', vi: 'Trước khi ăn quân, hãy xem quân đó được gì bảo vệ.' },
  'b03l1-07.tempt': {
    en: 'The Soldier is protected: Black’s Chariot behind it takes back, and you lose your Chariot for a Soldier.',
    vi: 'Quân Tốt được bảo vệ: Xe Đen phía sau ăn lại, và bạn mất Xe để đổi lấy một quân Tốt.',
  },
  'b03l2-01.text': {
    en: 'The Horse moves one point straight, then one point diagonally outward. In the open, as here, it has eight points.',
    vi: 'Mã đi thẳng một điểm, rồi chéo ra ngoài một điểm. Ở chỗ trống như ở đây, Mã có tám điểm.',
  },
  'b03l2-02.text': {
    en: 'The straight first step is the Horse’s “leg”. Your Soldier stands on it (highlighted), so the two moves through that point are blocked. Unlike a chess knight, a Xiangqi Horse cannot jump.',
    vi: 'Bước đi thẳng đầu tiên là “chân Mã”. Quân Tốt của bạn đứng ở đó (được tô sáng), nên hai nước đi qua điểm đó bị cản. Khác với quân mã trong cờ vua, Mã trong cờ tướng không nhảy qua được.',
  },
  'b03l2-03.text': {
    en: 'A piece on a landing point does not block anything else. The enemy Horse there can be captured; your own Cannon takes away only that one point. Only a piece on the leg blocks two moves.',
    vi: 'Quân đứng ở điểm đến không cản nước nào khác. Quân Mã đối phương ở đó có thể bị ăn; quân Pháo của bạn chỉ lấy đi đúng một điểm đó. Chỉ quân đứng ở chân Mã mới cản hai nước.',
  },
  'b03l2-04.prompt': {
    en: 'Tap every point the Horse can move to. Look at its legs first.',
    vi: 'Chạm vào mọi điểm Mã có thể đi tới. Hãy nhìn chân Mã trước.',
  },
  'b03l2-04.expl': {
    en: 'Near the edge the Horse has only three points; its other moves would leave the board.',
    vi: 'Ở gần mép bàn cờ, Mã chỉ có ba điểm; các nước khác sẽ ra ngoài bàn cờ.',
  },
  'b03l2-05.prompt': { en: 'You play Black. Tap every point your Horse can move to.', vi: 'Bạn cầm quân Đen. Chạm vào mọi điểm Mã của bạn có thể đi tới.' },
  'b03l2-05.expl': {
    en: 'Near the edge your Horse has only three points; the others would leave the board.',
    vi: 'Ở gần mép bàn cờ, Mã của bạn chỉ có ba điểm; các nước khác sẽ ra ngoài bàn cờ.',
  },
  'b03l2-06.prompt': {
    en: 'Two of the Horse’s legs are blocked. Tap every point it can still reach.',
    vi: 'Hai chân Mã bị cản. Chạm vào mọi điểm Mã vẫn đi tới được.',
  },
  'b03l2-06.expl': {
    en: 'The Soldiers next to it block the moves through those points, so four moves remain.',
    vi: 'Hai quân Tốt sát bên cản các nước đi qua những điểm đó, nên còn bốn nước.',
  },
  'b03l2-07.prompt': {
    en: 'Which statements about your Horse are true here? Tick all of them.',
    vi: 'Những câu nào về quân Mã của bạn là đúng ở đây? Hãy chọn tất cả.',
  },
  'b03l2-07.a.t': { en: 'The Red Soldier in front of it blocks two of its moves', vi: 'Quân Tốt Đỏ phía trước cản hai nước đi của nó' },
  'b03l2-07.a': {
    en: 'Right: the Soldier stands on that leg, so both moves through it are blocked.',
    vi: 'Đúng: quân Tốt đứng ở chân Mã đó, nên cả hai nước đi qua đó đều bị cản.',
  },
  'b03l2-07.b.t': { en: 'It can capture the Red Horse', vi: 'Mã của bạn ăn được quân Mã Đỏ' },
  'b03l2-07.b': { en: 'Right: the leg towards the Red Horse is free.', vi: 'Đúng: chân Mã về phía quân Mã Đỏ còn trống.' },
  'b03l2-07.c.t': { en: 'It can jump over the Soldier, like a chess knight', vi: 'Mã nhảy qua được quân Tốt, như quân mã trong cờ vua' },
  'b03l2-07.c': { en: 'No: a piece on the leg blocks the Horse; it never jumps.', vi: 'Không: quân đứng ở chân Mã cản Mã lại; Mã không bao giờ nhảy qua.' },
  'b03l2-07.d.t': { en: 'A piece on a landing point blocks that move', vi: 'Quân đứng ở điểm đến cản nước đi đó' },
  'b03l2-07.d': {
    en: 'No: an enemy piece on a landing point can be captured. Only the leg matters for blocking.',
    vi: 'Không: quân đối phương ở điểm đến có thể bị ăn. Chỉ chân Mã mới quyết định việc bị cản.',
  },
  'b03l2-08.prompt': { en: 'Tap every point your Horse can move to.', vi: 'Chạm vào mọi điểm Mã của bạn có thể đi tới.' },
  'b03l2-08.expl': {
    en: 'Your own Soldier blocks one leg; through the other legs the Horse can take the Cannon or go to two empty points.',
    vi: 'Quân Tốt của bạn cản một chân Mã; qua các chân còn lại, Mã có thể ăn quân Pháo hoặc đi tới hai điểm trống.',
  },
  'b03l3-01.text': {
    en: 'A piece attacks every enemy piece it could capture on its next move. Your Chariot attacks the Cannon at the end of its open file; your Horse attacks two pieces through free legs (highlighted). Black’s Chariot is attacked by neither.',
    vi: 'Một quân tấn công mọi quân đối phương mà nó có thể ăn ở nước tiếp theo. Xe của bạn tấn công quân Pháo ở cuối cột trống; Mã của bạn tấn công hai quân qua các chân Mã còn trống (được tô sáng). Xe Đen không bị quân nào tấn công.',
  },
  'b03l3-02.prompt': {
    en: 'Win the biggest piece you can with your Horse. Watch out for blocked legs!',
    vi: 'Hãy dùng Mã ăn quân lớn nhất có thể. Cẩn thận chân Mã bị cản!',
  },
  'b03l3-02.expl': {
    en: 'The Black Soldier blocks the leg towards the Cannon, but the leg towards the Chariot is free.',
    vi: 'Quân Tốt Đen cản chân Mã về phía quân Pháo, nhưng chân Mã về phía quân Xe còn trống.',
  },
  'b03l3-03.prompt': {
    en: 'Tap every Black piece your Chariot or Horse can capture now.',
    vi: 'Chạm vào mọi quân Đen mà Xe hoặc Mã của bạn ăn được ngay bây giờ.',
  },
  'b03l3-03.expl': {
    en: 'The Chariot reaches the Horse up its open file; the Horse reaches the Cannon and one Chariot through free legs. The other Chariot is out of reach.',
    vi: 'Xe với tới quân Mã trên cột trống; Mã với tới quân Pháo và một quân Xe qua các chân Mã trống. Quân Xe còn lại nằm ngoài tầm.',
  },
  'b03l3-04.prompt': {
    en: 'You play Black. Tap every Red piece your Chariot or Horse can capture now.',
    vi: 'Bạn cầm quân Đen. Chạm vào mọi quân Đỏ mà Xe hoặc Mã của bạn ăn được ngay bây giờ.',
  },
  'b03l3-04.expl': {
    en: 'Your Chariot reaches the Cannon along its open file; your Horse reaches both Red Horses through free legs. Red’s Chariot is out of reach.',
    vi: 'Xe của bạn với tới quân Pháo theo cột trống; Mã của bạn với tới cả hai quân Mã Đỏ qua các chân Mã trống. Xe Đỏ nằm ngoài tầm.',
  },
  'b03l3-05.prompt': { en: 'Win the biggest piece you can with your Horse. Watch its legs.', vi: 'Hãy dùng Mã ăn quân lớn nhất có thể. Để ý chân Mã.' },
  'b03l3-05.expl': {
    en: 'Your own Soldier blocks the leg towards Black’s Chariot, so the Cannon is the biggest piece your Horse can reach.',
    vi: 'Quân Tốt của bạn cản chân Mã về phía Xe Đen, nên quân Pháo là quân lớn nhất Mã của bạn với tới được.',
  },
  'b03l3-05.purpose': { en: 'The Horse takes a Cannon that nothing protects.', vi: 'Mã ăn được quân Pháo không được bảo vệ.' },
  'b03l3-05.key': { en: 'Black has nothing that can take back.', vi: 'Bên Đen không có quân nào ăn lại được.' },
  'b03l3-05.error': { en: 'Check each leg before you choose the target.', vi: 'Hãy kiểm tra từng chân Mã trước khi chọn quân để ăn.' },
  'b03l3-05.tempt': { en: 'That wins only a Soldier; a bigger piece is within reach.', vi: 'Nước đó chỉ ăn được một quân Tốt; có quân lớn hơn trong tầm với.' },
  'b03l3-06.prompt': { en: 'Tap every Black piece you can capture now.', vi: 'Chạm vào mọi quân Đen mà bạn ăn được ngay bây giờ.' },
  'b03l3-06.expl': {
    en: 'Your Chariot reaches the Cannon; your Horse reaches the Soldier and the Chariot. Your own Soldier blocks the leg towards Black’s Horse.',
    vi: 'Xe của bạn với tới quân Pháo; Mã của bạn với tới quân Tốt và quân Xe. Quân Tốt của bạn cản chân Mã về phía quân Mã Đen.',
  },
  'b03l3-07.prompt': { en: 'Tap every one of your pieces that Red can capture now.', vi: 'Chạm vào mọi quân của bạn mà bên Đỏ ăn được ngay bây giờ.' },
  'b03l3-07.expl': {
    en: 'Red’s Horse has come forward to the edge of the river on Red’s side. Through its free leg it attacks two of your Soldiers; no other Red piece can capture anything yet.',
    vi: 'Mã Đỏ đã tiến lên sát bờ sông bên phía Đỏ. Qua chân Mã còn trống, nó tấn công hai quân Tốt của bạn; chưa quân Đỏ nào khác ăn được quân nào.',
  },
  'b03-c01.prompt': { en: 'Tap every point your Chariot can move to.', vi: 'Chạm vào mọi điểm Xe của bạn có thể đi tới.' },
  'b03-c01.expl': {
    en: 'Up the file it can take the Horse; down the file your Elephant stops it; along the rank your own Horse stops it on one side.',
    vi: 'Lên theo cột, Xe ăn được quân Mã; xuống theo cột, quân Tượng của bạn chặn Xe; trên hàng ngang, quân Mã của bạn chặn Xe ở một phía.',
  },
  'b03-c02.prompt': { en: 'Tap every point your Chariot can move to.', vi: 'Chạm vào mọi điểm Xe của bạn có thể đi tới.' },
  'b03-c02.expl': {
    en: 'Forward it can go as far as the Red Horse and take it; back to your edge; sideways your own Soldier stops it on one side.',
    vi: 'Phía trước, Xe đi tới quân Mã Đỏ và ăn được nó; lùi về tới mép bàn cờ; sang ngang, quân Tốt của bạn chặn Xe ở một phía.',
  },
  'b03-c03.prompt': { en: 'Find the best capture.', vi: 'Hãy tìm nước ăn quân tốt nhất.' },
  'b03-c03.expl': {
    en: 'The Horse along the rank is free. The Chariot up the file is protected by Black’s Horse.',
    vi: 'Quân Mã trên hàng ngang không được bảo vệ. Quân Xe trên cột được Mã Đen bảo vệ.',
  },
  'b03-c03.purpose': { en: 'Your Chariot wins a Horse for nothing.', vi: 'Xe của bạn ăn không một quân Mã.' },
  'b03-c03.key': { en: 'Black cannot take back on that point.', vi: 'Bên Đen không ăn lại được ở điểm đó.' },
  'b03-c03.error': { en: 'Before you capture, check whether the target is protected.', vi: 'Trước khi ăn quân, hãy xem quân đó có được bảo vệ không.' },
  'b03-c03.tempt': {
    en: 'Black’s Horse takes back, so you only trade Chariots instead of winning a piece.',
    vi: 'Mã Đen ăn lại, nên bạn chỉ đổi Xe lấy Xe thay vì được quân.',
  },
  'b03-c04.prompt': { en: 'Find the best capture.', vi: 'Hãy tìm nước ăn quân tốt nhất.' },
  'b03-c04.expl': {
    en: 'The Cannon along the rank is free; the Horse ahead on the file is protected by Red’s Chariot behind it.',
    vi: 'Quân Pháo trên hàng ngang không được bảo vệ; quân Mã phía trước trên cột được Xe Đỏ phía sau bảo vệ.',
  },
  'b03-c04.purpose': { en: 'Your Chariot wins a Cannon for nothing.', vi: 'Xe của bạn ăn không một quân Pháo.' },
  'b03-c04.key': { en: 'Red has nothing that can take back on that point.', vi: 'Bên Đỏ không có quân nào ăn lại được ở điểm đó.' },
  'b03-c04.error': { en: 'Before you capture, check whether the target is protected.', vi: 'Trước khi ăn quân, hãy xem quân đó có được bảo vệ không.' },
  'b03-c04.tempt': {
    en: 'Red’s Chariot behind the Horse takes back: you would give your Chariot for a Horse.',
    vi: 'Xe Đỏ phía sau quân Mã ăn lại: bạn sẽ mất Xe để đổi lấy một quân Mã.',
  },
  'b03-c05.prompt': {
    en: 'Can your Chariot capture the Black Horse at the far end of its file?',
    vi: 'Xe của bạn có ăn được quân Mã Đen ở cuối cột của nó không?',
  },
  'b03-c05.a.t': {
    en: 'No: your own Soldier is in the way, and a Chariot never jumps',
    vi: 'Không: quân Tốt của bạn cản đường, và Xe không bao giờ nhảy qua quân',
  },
  'b03-c05.a': { en: 'Right: the Chariot’s line ends just before your Soldier.', vi: 'Đúng: đường đi của Xe dừng ngay trước quân Tốt của bạn.' },
  'b03-c05.b.t': { en: 'Yes: a Chariot may jump over its own pieces', vi: 'Có: Xe được nhảy qua quân của mình' },
  'b03-c05.b': { en: 'No: a Chariot never jumps over any piece.', vi: 'Không: Xe không bao giờ nhảy qua bất kỳ quân nào.' },
  'b03-c05.c.t': { en: 'Yes: a Chariot controls the whole file', vi: 'Có: Xe khống chế cả cột' },
  'b03-c05.c': { en: 'No: it controls the file only up to the first piece.', vi: 'Không: Xe chỉ khống chế cột tới quân đầu tiên.' },
  'b03-c06.prompt': { en: 'Tap every point your Horse can move to.', vi: 'Chạm vào mọi điểm Mã của bạn có thể đi tới.' },
  'b03-c06.expl': {
    en: 'The Black Soldier in front of it and your Cannon beside it block two legs; through the other two legs it reaches four points, one of them a capture.',
    vi: 'Quân Tốt Đen phía trước và quân Pháo của bạn bên cạnh cản hai chân Mã; qua hai chân còn lại, Mã tới được bốn điểm, trong đó có một nước ăn quân.',
  },
  'b03-c07.prompt': { en: 'Tap every point your Horse can move to.', vi: 'Chạm vào mọi điểm Mã của bạn có thể đi tới.' },
  'b03-c07.expl': {
    en: 'Three legs are blocked, by your Advisor, your Soldier and a Red Soldier. Through the free leg it reaches two points.',
    vi: 'Ba chân Mã bị cản, bởi quân Sĩ, quân Tốt của bạn và một quân Tốt Đỏ. Qua chân còn trống, Mã tới được hai điểm.',
  },
  'b03-c08.prompt': { en: 'Tap every point your Horse can move to.', vi: 'Chạm vào mọi điểm Mã của bạn có thể đi tới.' },
  'b03-c08.expl': {
    en: 'Near the corner the Horse has few moves: one landing point holds your own Elephant, and it can capture the Black Horse.',
    vi: 'Ở gần góc, Mã có ít nước đi: một điểm đến có quân Tượng của bạn, và Mã có thể ăn quân Mã Đen.',
  },
  'b03-c09.prompt': {
    en: 'Which statements about your Horse are true here? Tick all of them.',
    vi: 'Những câu nào về quân Mã của bạn là đúng ở đây? Hãy chọn tất cả.',
  },
  'b03-c09.a.t': { en: 'It can capture the Red Horse', vi: 'Mã của bạn ăn được quân Mã Đỏ' },
  'b03-c09.a': { en: 'Right: the leg on that side is free.', vi: 'Đúng: chân Mã ở phía đó còn trống.' },
  'b03-c09.b.t': { en: 'It has exactly two moves here', vi: 'Ở đây Mã có đúng hai nước đi' },
  'b03-c09.b': {
    en: 'Right: the edge and your Cannon on one leg leave only two moves.',
    vi: 'Đúng: mép bàn cờ và quân Pháo của bạn ở một chân Mã chỉ còn để lại hai nước.',
  },
  'b03-c09.c.t': { en: 'It can jump over your own Cannon beside it', vi: 'Mã nhảy qua được quân Pháo của bạn bên cạnh' },
  'b03-c09.c': {
    en: 'No: your Cannon stands on a leg and blocks the two moves through it.',
    vi: 'Không: quân Pháo của bạn đứng ở chân Mã và cản hai nước đi qua đó.',
  },
  'b03-c09.d.t': { en: 'A piece on a landing point blocks that move', vi: 'Quân đứng ở điểm đến cản nước đi đó' },
  'b03-c09.d': { en: 'No: an enemy piece on a landing point can be captured.', vi: 'Không: quân đối phương ở điểm đến có thể bị ăn.' },
  'b03-c10.prompt': { en: 'Find the best capture.', vi: 'Hãy tìm nước ăn quân tốt nhất.' },
  'b03-c10.expl': {
    en: 'Your Soldier blocks the leg towards Red’s Chariot, so the biggest piece your Horse can take is the Cannon.',
    vi: 'Quân Tốt của bạn cản chân Mã về phía Xe Đỏ, nên quân lớn nhất Mã của bạn ăn được là quân Pháo.',
  },
  'b03-c10.purpose': { en: 'Your Horse wins a Cannon for nothing.', vi: 'Mã của bạn ăn không một quân Pháo.' },
  'b03-c10.key': { en: 'Red cannot take back on that point.', vi: 'Bên Đỏ không ăn lại được ở điểm đó.' },
  'b03-c10.error': { en: 'Check each leg before you choose the target.', vi: 'Hãy kiểm tra từng chân Mã trước khi chọn quân để ăn.' },
  'b03-c10.tempt': { en: 'That wins only a Soldier; a bigger piece is within reach.', vi: 'Nước đó chỉ ăn được một quân Tốt; có quân lớn hơn trong tầm với.' },
  'b03-c11.prompt': { en: 'Tap every Black piece you can capture now.', vi: 'Chạm vào mọi quân Đen mà bạn ăn được ngay bây giờ.' },
  'b03-c11.expl': {
    en: 'Your Chariot reaches the Cannon at the end of its open file; your Horse reaches a Chariot and a Horse. The Horse behind the Cannon is out of reach.',
    vi: 'Xe của bạn với tới quân Pháo ở cuối cột trống; Mã của bạn với tới một quân Xe và một quân Mã. Quân Mã sau quân Pháo nằm ngoài tầm.',
  },
  'b03-c12.prompt': { en: 'Tap every Red piece you can capture now.', vi: 'Chạm vào mọi quân Đỏ mà bạn ăn được ngay bây giờ.' },
  'b03-c12.expl': {
    en: 'Your Chariot reaches the Horse along its file and the Soldier along its rank; your Horse reaches the Cannon. The Elephant behind the Horse is out of reach.',
    vi: 'Xe của bạn với tới quân Mã theo cột và quân Tốt theo hàng; Mã của bạn với tới quân Pháo. Quân Tượng phía sau quân Mã nằm ngoài tầm.',
  },
  'b03-c13.prompt': { en: 'Tap every Black piece you can capture now.', vi: 'Chạm vào mọi quân Đen mà bạn ăn được ngay bây giờ.' },
  'b03-c13.expl': {
    en: 'Your Horse reaches the Chariot and the Cannon through free legs. The Horse in front of it blocks the leg towards the other Chariot, and a Horse never takes a piece right next to it.',
    vi: 'Mã của bạn với tới quân Xe và quân Pháo qua các chân Mã trống. Quân Mã phía trước cản chân Mã về phía quân Xe kia, và Mã không bao giờ ăn quân đứng sát bên nó.',
  },
  'b03-c14.prompt': { en: 'Tap every Red piece you can capture now.', vi: 'Chạm vào mọi quân Đỏ mà bạn ăn được ngay bây giờ.' },
  'b03-c14.expl': {
    en: 'Your Chariot reaches the Chariot in the corner and the Horse along its rank; your Horse reaches the Cannon. Red’s Elephant is out of reach.',
    vi: 'Xe của bạn với tới quân Xe ở góc và quân Mã theo hàng; Mã của bạn với tới quân Pháo. Quân Tượng Đỏ nằm ngoài tầm.',
  },
  'b03-c15.prompt': { en: 'Find the best capture.', vi: 'Hãy tìm nước ăn quân tốt nhất.' },
  'b03-c15.expl': {
    en: 'Your Horse can take a Chariot; your Chariot can only take a Horse.',
    vi: 'Mã của bạn ăn được một quân Xe; Xe của bạn chỉ ăn được một quân Mã.',
  },
  'b03-c15.purpose': { en: 'Your Horse wins a Chariot, the biggest piece on offer.', vi: 'Mã của bạn ăn được quân Xe, quân lớn nhất có thể ăn.' },
  'b03-c15.key': { en: 'Nothing can take back on that point.', vi: 'Không quân nào ăn lại được ở điểm đó.' },
  'b03-c15.error': { en: 'Compare what each capture wins.', vi: 'Hãy so sánh mỗi nước ăn quân được gì.' },
  'b03-c15.tempt': {
    en: 'That wins a Horse, but your Horse could take a Chariot.',
    vi: 'Nước đó ăn được một quân Mã, nhưng Mã của bạn có thể ăn một quân Xe.',
  },
  'b03-c16.prompt': { en: 'Tap every Black piece you can capture now.', vi: 'Chạm vào mọi quân Đen mà bạn ăn được ngay bây giờ.' },
  'b03-c16.expl': {
    en: 'Your Horse has jumped forward to the edge of the river; through its free legs it attacks two Soldiers. Nothing else of yours can capture yet.',
    vi: 'Mã của bạn đã nhảy lên sát bờ sông; qua các chân Mã còn trống, nó tấn công hai quân Tốt. Chưa quân nào khác của bạn ăn được quân nào.',
  },

  // ---------- New course: b04 "Cannon and Soldier" (S3.1.d; lessons b04l1–b04l3 + check pool b04-check) ----------
  'b04.title': { en: 'Cannon and Soldier', vi: 'Pháo và Tốt' },
  'b04.desc': {
    en: 'How the Cannon moves and captures over a screen, how the Soldier changes after the river, and reading every piece on a full board.',
    vi: 'Cách Pháo đi và ăn quân qua ngòi, Tốt thay đổi thế nào sau khi qua sông, và đọc nước đi của mọi quân trên bàn cờ đầy đủ.',
  },
  'b04l1.title': { en: 'The Cannon and its screen', vi: 'Pháo và ngòi Pháo' },
  'b04l2.title': { en: 'The Soldier before and after the river', vi: 'Tốt trước và sau khi qua sông' },
  'b04l3.title': { en: 'Every piece on a full board', vi: 'Mọi quân trên bàn cờ đầy đủ' },
  'b04l1-01.text': {
    en: 'When it is not capturing, the Cannon moves exactly like a Chariot: any number of points along a file or a rank, as long as the line is empty.',
    vi: 'Khi không ăn quân, Pháo đi giống hệt Xe: bao nhiêu điểm cũng được theo cột hoặc theo hàng, miễn là đường đi trống.',
  },
  'b04l1-02.text': {
    en: 'The Cannon cannot capture a piece directly in its line with nothing in between. Here Black’s Chariot is safe from it: the Cannon’s line simply stops one point before the Chariot.',
    vi: 'Pháo không ăn được quân đứng trên đường đi của nó mà ở giữa không có quân nào. Ở đây Xe Đen an toàn trước Pháo: đường đi của Pháo dừng ngay trước Xe.',
  },
  'b04l1-03.text': {
    en: 'To capture, the Cannon jumps over exactly one piece, the “screen” (highlighted), and lands on the enemy piece behind it. The screen is only for capturing: the Cannon can never jump over it to an empty point.',
    vi: 'Để ăn quân, Pháo nhảy qua đúng một quân, gọi là “ngòi” (được tô sáng), và ăn quân đối phương phía sau. Ngòi chỉ dùng để ăn quân: Pháo không bao giờ nhảy qua ngòi tới một điểm trống.',
  },
  'b04l1-04.prompt': { en: 'Capture with the Cannon. Remember: it needs a screen.', vi: 'Dùng Pháo ăn quân. Nhớ rằng Pháo cần có ngòi.' },
  'b04l1-04.expl': {
    en: 'Black’s own Cannon is the screen: your Cannon jumps over it and takes the Horse.',
    vi: 'Chính quân Pháo Đen làm ngòi: Pháo của bạn nhảy qua nó và ăn quân Mã.',
  },
  'b04l1-05.prompt': {
    en: 'You play Black. Capture with your Cannon. Remember: it needs a screen.',
    vi: 'Bạn cầm quân Đen. Dùng Pháo ăn quân. Nhớ rằng Pháo cần có ngòi.',
  },
  'b04l1-05.expl': {
    en: 'Red’s Cannon is the screen: your Cannon jumps over it and takes the Horse.',
    vi: 'Quân Pháo Đỏ làm ngòi: Pháo của bạn nhảy qua nó và ăn quân Mã.',
  },
  'b04l1-06.prompt': { en: 'Your own piece can be the screen too. Win Black’s Chariot.', vi: 'Quân của mình cũng làm ngòi được. Hãy ăn Xe Đen.' },
  'b04l1-06.expl': {
    en: 'Your Soldier is the only piece between the Cannon and the Chariot, so it serves as the screen.',
    vi: 'Quân Tốt của bạn là quân duy nhất giữa Pháo và Xe, nên nó làm ngòi.',
  },
  'b04l1-06.purpose': {
    en: 'Your Cannon wins a Chariot, using your own Soldier as the screen.',
    vi: 'Pháo của bạn ăn được quân Xe, dùng chính quân Tốt của bạn làm ngòi.',
  },
  'b04l1-06.key': { en: 'Black has nothing that can take back.', vi: 'Bên Đen không có quân nào ăn lại được.' },
  'b04l1-06.error': {
    en: 'Count the pieces between your Cannon and the target: it needs exactly one.',
    vi: 'Hãy đếm số quân giữa Pháo và quân muốn ăn: phải có đúng một quân.',
  },
  'b04l1-06.tempt': {
    en: 'That only moves the Cannon closer: without a capture the Chariot stays on the board.',
    vi: 'Nước đó chỉ đưa Pháo lại gần: không ăn quân thì quân Xe vẫn còn trên bàn cờ.',
  },
  'b04l1-07.prompt': {
    en: 'You play Black. Tap every point your Cannon can move to or capture on.',
    vi: 'Bạn cầm quân Đen. Chạm vào mọi điểm Pháo của bạn có thể đi tới hoặc ăn quân.',
  },
  'b04l1-07.expl': {
    en: 'Along empty lines it moves like a Chariot. Forward it stops before the Red Horse, but over that Horse it can capture Red’s Chariot.',
    vi: 'Trên đường trống, Pháo đi như Xe. Phía trước, Pháo dừng trước quân Mã Đỏ, nhưng qua quân Mã đó Pháo ăn được Xe Đỏ.',
  },
  'b04l1-08.prompt': { en: 'Which piece can your Cannon capture?', vi: 'Pháo của bạn ăn được quân nào?' },
  'b04l1-08.a.t': { en: 'The Cannon ahead, behind your Soldier', vi: 'Quân Pháo phía trước, sau quân Tốt của bạn' },
  'b04l1-08.a': {
    en: 'Right: your Soldier is the only piece in between, so it is the screen.',
    vi: 'Đúng: quân Tốt của bạn là quân duy nhất ở giữa, nên nó là ngòi.',
  },
  'b04l1-08.b.t': { en: 'The Soldier behind that Cannon', vi: 'Quân Tốt phía sau quân Pháo đó' },
  'b04l1-08.b': {
    en: 'No: there are two pieces in between. A Cannon jumps over exactly one.',
    vi: 'Không: ở giữa có hai quân. Pháo chỉ nhảy qua đúng một quân.',
  },
  'b04l1-08.c.t': { en: 'The Horse right next to it', vi: 'Quân Mã ngay bên cạnh' },
  'b04l1-08.c': {
    en: 'No: with nothing in between there is no screen, so the Cannon cannot capture it.',
    vi: 'Không: ở giữa không có quân nào nên không có ngòi, Pháo không ăn được nó.',
  },
  'b04l1-08.d.t': {
    en: 'None: but it can jump over your Soldier to the empty point behind it',
    vi: 'Không quân nào: nhưng Pháo nhảy được qua quân Tốt của bạn tới điểm trống phía sau',
  },
  'b04l1-08.d': {
    en: 'No: a Cannon jumps only to capture. It can never land on an empty point beyond a screen.',
    vi: 'Không: Pháo chỉ nhảy để ăn quân. Pháo không bao giờ đáp xuống điểm trống phía sau ngòi.',
  },
  'b04l2-01.text': {
    en: 'The Soldier moves one point forward. Before it crosses the river, that is its only move: no sideways steps and never backward.',
    vi: 'Tốt đi tiến một điểm. Khi chưa qua sông, đó là nước đi duy nhất: không đi ngang và không bao giờ lùi.',
  },
  'b04l2-02.text': {
    en: 'Once across the river, the Soldier may also step one point left or right. It still never moves backward, and it captures the same way it moves.',
    vi: 'Khi đã qua sông, Tốt được đi ngang một điểm sang trái hoặc phải. Tốt vẫn không bao giờ đi lùi, và ăn quân giống như cách nó đi.',
  },
  'b04l2-03.text': {
    en: 'A Soldier that reaches the last rank does not become a stronger piece: Xiangqi has no promotion. With nowhere forward to go, it can only step sideways.',
    vi: 'Tốt đi tới hàng cuối cùng không biến thành quân mạnh hơn: cờ tướng không có phong cấp. Không còn đường tiến, Tốt chỉ có thể đi ngang.',
  },
  'b04l2-04.prompt': {
    en: 'Your Soldier has crossed the river. Tap every point it can move to.',
    vi: 'Quân Tốt của bạn đã qua sông. Chạm vào mọi điểm nó có thể đi tới.',
  },
  'b04l2-04.expl': {
    en: 'Forward one point, or sideways towards the middle; the edge of the board is on its other side.',
    vi: 'Tiến một điểm, hoặc đi ngang vào phía giữa; phía bên kia là mép bàn cờ.',
  },
  'b04l2-05.prompt': {
    en: 'You play Black. Your Soldier has crossed the river. Tap every point it can move to.',
    vi: 'Bạn cầm quân Đen. Quân Tốt của bạn đã qua sông. Chạm vào mọi điểm nó có thể đi tới.',
  },
  'b04l2-05.expl': {
    en: 'Forward one point, or sideways towards the middle; the edge of the board is on its other side.',
    vi: 'Tiến một điểm, hoặc đi ngang vào phía giữa; phía bên kia là mép bàn cờ.',
  },
  'b04l2-06.prompt': {
    en: 'Your Soldier can capture forward or sideways. Win the most valuable piece.',
    vi: 'Tốt có thể ăn tiến hoặc ăn ngang. Hãy ăn quân giá trị nhất.',
  },
  'b04l2-06.expl': {
    en: 'Across the river your Soldier captures sideways too, so it can take the Chariot.',
    vi: 'Đã qua sông nên Tốt của bạn ăn ngang được, và có thể ăn quân Xe.',
  },
  'b04l2-06.purpose': { en: 'Your Soldier wins a Chariot with a sideways capture.', vi: 'Quân Tốt của bạn ăn được quân Xe bằng một nước ăn ngang.' },
  'b04l2-06.key': { en: 'Black has nothing that can take back.', vi: 'Bên Đen không có quân nào ăn lại được.' },
  'b04l2-06.error': {
    en: 'A Soldier across the river captures forward or sideways: compare the pieces it can reach.',
    vi: 'Tốt đã qua sông ăn tiến hoặc ăn ngang: hãy so sánh các quân nó với tới.',
  },
  'b04l2-06.tempt': {
    en: 'That wins only a Horse; the Chariot beside your Soldier is worth more.',
    vi: 'Nước đó chỉ ăn được quân Mã; quân Xe bên cạnh Tốt của bạn giá trị hơn.',
  },
  'b04l2-07.prompt': {
    en: 'Which statements about your Soldiers are true? Tick all of them.',
    vi: 'Những câu nào về các quân Tốt của bạn là đúng? Hãy chọn tất cả.',
  },
  'b04l2-07.a.t': { en: 'The Soldier still on your side of the river can only move forward', vi: 'Quân Tốt còn ở phần sân của bạn chỉ có thể tiến' },
  'b04l2-07.a': { en: 'Right: before the river a Soldier has no sideways step.', vi: 'Đúng: trước khi qua sông, Tốt không đi ngang được.' },
  'b04l2-07.b.t': { en: 'The Soldier across the river may step sideways', vi: 'Quân Tốt đã qua sông được đi ngang' },
  'b04l2-07.b': {
    en: 'Right: across the river it may step left or right as well as forward.',
    vi: 'Đúng: đã qua sông, Tốt được đi sang trái, sang phải và tiến.',
  },
  'b04l2-07.c.t': { en: 'The Soldier on the last rank becomes a stronger piece', vi: 'Quân Tốt ở hàng cuối biến thành quân mạnh hơn' },
  'b04l2-07.c': {
    en: 'No: a Soldier never promotes. On the last rank it can only step sideways.',
    vi: 'Không: Tốt không bao giờ được phong cấp. Ở hàng cuối, Tốt chỉ có thể đi ngang.',
  },
  'b04l2-07.d.t': { en: 'Any Soldier may step back towards your own side', vi: 'Quân Tốt nào cũng được lùi về phần sân của bạn' },
  'b04l2-07.d': { en: 'No: Soldiers never move backward.', vi: 'Không: Tốt không bao giờ đi lùi.' },
  'b04l2-08.prompt': { en: 'Tap every point your Soldier can move to.', vi: 'Chạm vào mọi điểm Tốt của bạn có thể đi tới.' },
  'b04l2-08.expl': {
    en: 'Across the river your Soldier can take the Advisor ahead of it or the Horse beside it, or step to the empty point on its other side.',
    vi: 'Đã qua sông, Tốt của bạn có thể ăn quân Sĩ phía trước hoặc quân Mã bên cạnh, hoặc đi tới điểm trống ở phía còn lại.',
  },
  'b04l3-01.text': {
    en: 'On a full board each piece still follows its own rule. Your central Cannon moves to the empty points along its lines, and over your own Soldier it can capture Black’s central Soldier.',
    vi: 'Trên bàn cờ đầy đủ, mỗi quân vẫn đi theo luật của nó. Pháo đầu của bạn đi tới các điểm trống trên đường đi, và qua quân Tốt của bạn, nó ăn được Tốt đầu của bên Đen.',
  },
  'b04l3-02.prompt': { en: 'Tap every point your Horse on file 7 can move to.', vi: 'Chạm vào mọi điểm Mã ở cột 7 của bạn có thể đi tới.' },
  'b04l3-02.expl': {
    en: 'Your Cannon blocks one of its legs, and two landing points hold your own pieces: four moves are left.',
    vi: 'Pháo của bạn cản một chân Mã, và hai điểm đến có quân của bạn: còn bốn nước đi.',
  },
  'b04l3-03.prompt': {
    en: 'You play Black. Tap every point your Cannon on file 2 can move to or capture on.',
    vi: 'Bạn cầm quân Đen. Chạm vào mọi điểm Pháo ở cột 2 của bạn có thể đi tới hoặc ăn quân.',
  },
  'b04l3-03.expl': {
    en: 'It moves along the empty points of its file and rank; over Red’s Cannon it can capture the Horse behind it.',
    vi: 'Pháo đi theo các điểm trống trên cột và trên hàng; qua quân Pháo Đỏ, nó ăn được quân Mã phía sau.',
  },
  'b04l3-04.prompt': { en: 'Tap every Black piece you can capture now.', vi: 'Chạm vào mọi quân Đen mà bạn ăn được ngay bây giờ.' },
  'b04l3-04.expl': {
    en: 'Both your Cannons can capture: the central one over your own Soldier, the other one over Black’s Horse.',
    vi: 'Cả hai Pháo của bạn đều ăn được quân: Pháo đầu qua quân Tốt của bạn, Pháo kia qua quân Mã Đen.',
  },
  'b04l3-05.prompt': {
    en: 'You play Black. Tap every Red piece you can capture now.',
    vi: 'Bạn cầm quân Đen. Chạm vào mọi quân Đỏ mà bạn ăn được ngay bây giờ.',
  },
  'b04l3-05.expl': {
    en: 'Your Cannon can take the Horse over Red’s Cannon, and your Soldier can take the Red Soldier in front of it.',
    vi: 'Pháo của bạn ăn được quân Mã qua quân Pháo Đỏ, và Tốt của bạn ăn được quân Tốt Đỏ trước mặt.',
  },
  'b04l3-06.prompt': { en: 'Find the best capture.', vi: 'Hãy tìm nước ăn quân tốt nhất.' },
  'b04l3-06.expl': {
    en: 'Over Black’s Horse your Cannon takes a Cannon that nothing protects.',
    vi: 'Qua quân Mã Đen, Pháo của bạn ăn quân Pháo không được bảo vệ.',
  },
  'b04l3-06.purpose': { en: 'Your Cannon wins a Cannon for nothing.', vi: 'Pháo của bạn ăn không một quân Pháo.' },
  'b04l3-06.key': { en: 'Black cannot take back on that point.', vi: 'Bên Đen không ăn lại được ở điểm đó.' },
  'b04l3-06.error': { en: 'Before you capture, check whether the target is protected.', vi: 'Trước khi ăn quân, hãy xem quân đó có được bảo vệ không.' },
  'b04l3-06.tempt': {
    en: 'Black’s Chariot takes back on that point, and you lose your Cannon for a Horse.',
    vi: 'Xe Đen ăn lại ở điểm đó, và bạn mất Pháo để đổi lấy quân Mã.',
  },
  'b04l3-07.prompt': {
    en: 'Red’s Horse has just taken your central Soldier. Tap every one of your pieces that can capture it.',
    vi: 'Mã Đỏ vừa ăn Tốt đầu của bạn. Chạm vào mọi quân của bạn có thể ăn nó.',
  },
  'b04l3-07.expl': {
    en: 'Both your Horses reach it through free legs, and your Cannon reaches it over the Soldier beside it. Your other Soldiers cannot capture sideways before the river, and the General, Advisors, Elephants and Chariots are out of reach.',
    vi: 'Cả hai quân Mã của bạn với tới nó qua các chân Mã trống, và Pháo của bạn với tới nó qua quân Tốt bên cạnh. Các quân Tốt khác chưa qua sông nên không ăn ngang được, còn Tướng, Sĩ, Tượng và Xe nằm ngoài tầm.',
  },
  'b04-c01.prompt': { en: 'Tap every point your Cannon can move to or capture on.', vi: 'Chạm vào mọi điểm Pháo của bạn có thể đi tới hoặc ăn quân.' },
  'b04-c01.expl': {
    en: 'It moves along empty lines; along the rank it stops before your Horse and before Black’s Horse, and over Black’s Soldier it can capture the Chariot.',
    vi: 'Pháo đi theo đường trống; trên hàng ngang, nó dừng trước quân Mã của bạn và trước quân Mã Đen, còn qua quân Tốt Đen, nó ăn được quân Xe.',
  },
  'b04-c02.prompt': { en: 'Tap every point your Cannon can move to or capture on.', vi: 'Chạm vào mọi điểm Pháo của bạn có thể đi tới hoặc ăn quân.' },
  'b04-c02.expl': {
    en: 'Forward it stops before Red’s Horse, but over that Horse it can capture Red’s Chariot. Your own Horse beside it blocks one side.',
    vi: 'Phía trước, Pháo dừng trước quân Mã Đỏ, nhưng qua quân Mã đó nó ăn được Xe Đỏ. Quân Mã của bạn bên cạnh chặn một phía.',
  },
  'b04-c03.prompt': { en: 'Find the best capture.', vi: 'Hãy tìm nước ăn quân tốt nhất.' },
  'b04-c03.expl': {
    en: 'Over your own Soldier the Cannon can take the Chariot; over Black’s Horse it can only take a Cannon.',
    vi: 'Qua quân Tốt của bạn, Pháo ăn được quân Xe; qua quân Mã Đen, nó chỉ ăn được quân Pháo.',
  },
  'b04-c03.purpose': { en: 'Your Cannon wins a Chariot, the biggest piece on offer.', vi: 'Pháo của bạn ăn được quân Xe, quân lớn nhất có thể ăn.' },
  'b04-c03.key': { en: 'Black has nothing that can take back.', vi: 'Bên Đen không có quân nào ăn lại được.' },
  'b04-c03.error': { en: 'Compare what each capture wins.', vi: 'Hãy so sánh mỗi nước ăn quân được gì.' },
  'b04-c03.tempt': { en: 'That wins a Cannon, but a Chariot was also within reach.', vi: 'Nước đó ăn được quân Pháo, nhưng quân Xe cũng nằm trong tầm.' },
  'b04-c04.prompt': { en: 'Find the best capture.', vi: 'Hãy tìm nước ăn quân tốt nhất.' },
  'b04-c04.expl': {
    en: 'Over Red’s Cannon on the same rank your Cannon can take the Chariot; over the Horse ahead it can only take an Advisor.',
    vi: 'Qua quân Pháo Đỏ trên cùng hàng, Pháo của bạn ăn được quân Xe; qua quân Mã phía trước, nó chỉ ăn được quân Sĩ.',
  },
  'b04-c04.purpose': { en: 'Your Cannon wins a Chariot, the biggest piece on offer.', vi: 'Pháo của bạn ăn được quân Xe, quân lớn nhất có thể ăn.' },
  'b04-c04.key': { en: 'Red has nothing that can take back.', vi: 'Bên Đỏ không có quân nào ăn lại được.' },
  'b04-c04.error': { en: 'Compare what each capture wins.', vi: 'Hãy so sánh mỗi nước ăn quân được gì.' },
  'b04-c04.tempt': {
    en: 'That wins only an Advisor, but a Chariot was also within reach.',
    vi: 'Nước đó chỉ ăn được quân Sĩ, nhưng quân Xe cũng nằm trong tầm.',
  },
  'b04-c05.prompt': {
    en: 'Which statements about your Cannon are true here? Tick all of them.',
    vi: 'Những câu nào về quân Pháo của bạn là đúng ở đây? Hãy chọn tất cả.',
  },
  'b04-c05.a.t': { en: 'It cannot capture the Horse right in front of it', vi: 'Pháo không ăn được quân Mã ngay trước mặt' },
  'b04-c05.a': { en: 'Right: with nothing in between, there is no screen.', vi: 'Đúng: ở giữa không có quân nào nên không có ngòi.' },
  'b04-c05.b.t': { en: 'It can capture the Chariot behind that Horse', vi: 'Pháo ăn được quân Xe phía sau quân Mã đó' },
  'b04-c05.b': { en: 'Right: the Horse is the only piece in between, so it is the screen.', vi: 'Đúng: quân Mã là quân duy nhất ở giữa, nên nó là ngòi.' },
  'b04-c05.c.t': { en: 'It can capture the Cannon at the far end of its file', vi: 'Pháo ăn được quân Pháo ở cuối cột' },
  'b04-c05.c': { en: 'No: two pieces stand in between. A Cannon jumps over exactly one.', vi: 'Không: ở giữa có hai quân. Pháo chỉ nhảy qua đúng một quân.' },
  'b04-c05.d.t': { en: 'It can jump over the Horse to the empty point behind it', vi: 'Pháo nhảy được qua quân Mã tới điểm trống phía sau' },
  'b04-c05.d': { en: 'No: a Cannon jumps only to capture, never to an empty point.', vi: 'Không: Pháo chỉ nhảy để ăn quân, không bao giờ tới điểm trống.' },
  'b04-c06.prompt': { en: 'Tap every point your Soldier can move to.', vi: 'Chạm vào mọi điểm Tốt của bạn có thể đi tới.' },
  'b04-c06.expl': {
    en: 'Across the river it can take the Horse ahead or step sideways to the free point; your own Horse holds the other side.',
    vi: 'Đã qua sông, Tốt có thể ăn quân Mã phía trước hoặc đi ngang tới điểm trống; quân Mã của bạn chiếm phía còn lại.',
  },
  'b04-c07.prompt': { en: 'Tap every point your Soldier can move to.', vi: 'Chạm vào mọi điểm Tốt của bạn có thể đi tới.' },
  'b04-c07.expl': {
    en: 'Before the river your Soldier moves only forward, so its one move is to take the Horse ahead.',
    vi: 'Chưa qua sông, Tốt của bạn chỉ đi tiến, nên nước duy nhất là ăn quân Mã phía trước.',
  },
  'b04-c08.prompt': { en: 'Tap every point your Soldier can move to.', vi: 'Chạm vào mọi điểm Tốt của bạn có thể đi tới.' },
  'b04-c08.expl': {
    en: 'On the last rank there is no forward move and no promotion: the Soldier can only step sideways, taking the Advisor or moving to the empty point.',
    vi: 'Ở hàng cuối không còn nước tiến và không có phong cấp: Tốt chỉ đi ngang, ăn quân Sĩ hoặc đi tới điểm trống.',
  },
  'b04-c09.prompt': {
    en: 'Your Soldier has reached Red’s back rank. Which statements are true? Tick all of them.',
    vi: 'Quân Tốt của bạn đã tới hàng cuối của bên Đỏ. Những câu nào đúng? Hãy chọn tất cả.',
  },
  'b04-c09.a.t': { en: 'It can still step sideways', vi: 'Tốt vẫn đi ngang được' },
  'b04-c09.a': { en: 'Right: sideways steps are all it has left.', vi: 'Đúng: đi ngang là tất cả những gì Tốt còn lại.' },
  'b04-c09.b.t': { en: 'It can never move back towards your side', vi: 'Tốt không bao giờ đi lùi về phần sân của bạn' },
  'b04-c09.b': { en: 'Right: Soldiers never move backward.', vi: 'Đúng: Tốt không bao giờ đi lùi.' },
  'b04-c09.c.t': { en: 'It now moves like a Chariot', vi: 'Bây giờ Tốt đi như Xe' },
  'b04-c09.c': { en: 'No: a Soldier never promotes; it stays a Soldier.', vi: 'Không: Tốt không bao giờ được phong cấp; nó vẫn là Tốt.' },
  'b04-c09.d.t': { en: 'It may step back one point to escape', vi: 'Tốt được lùi một điểm để thoát' },
  'b04-c09.d': { en: 'No: a Soldier never steps back, wherever it stands.', vi: 'Không: Tốt không bao giờ lùi, dù đứng ở đâu.' },
  'b04-c10.prompt': { en: 'Find the best capture.', vi: 'Hãy tìm nước ăn quân tốt nhất.' },
  'b04-c10.expl': {
    en: 'Across the river your Soldier can capture forward and sideways; the Cannon ahead is the most valuable piece it can reach.',
    vi: 'Đã qua sông, Tốt ăn được quân phía trước và hai bên; quân Pháo phía trước là quân giá trị nhất nó với tới.',
  },
  'b04-c10.purpose': { en: 'Your Soldier wins a Cannon for nothing.', vi: 'Quân Tốt của bạn ăn không một quân Pháo.' },
  'b04-c10.key': { en: 'Black cannot take back on that point.', vi: 'Bên Đen không ăn lại được ở điểm đó.' },
  'b04-c10.error': { en: 'Compare the pieces your Soldier can reach.', vi: 'Hãy so sánh các quân mà Tốt của bạn với tới.' },
  'b04-c10.tempt': {
    en: 'That wins a Horse, but the Cannon ahead is worth a little more.',
    vi: 'Nước đó ăn được quân Mã, nhưng quân Pháo phía trước giá trị hơn một chút.',
  },
  'b04-c11.prompt': { en: 'Tap every Black piece you can capture now.', vi: 'Chạm vào mọi quân Đen mà bạn ăn được ngay bây giờ.' },
  'b04-c11.expl': {
    en: 'Your Soldier can take the Soldier in front of it, and over your own Soldier your central Cannon can take Black’s central Soldier.',
    vi: 'Tốt của bạn ăn được quân Tốt trước mặt, và qua quân Tốt của bạn, Pháo đầu ăn được Tốt đầu của bên Đen.',
  },
  'b04-c12.prompt': { en: 'Tap every Red piece you can capture now.', vi: 'Chạm vào mọi quân Đỏ mà bạn ăn được ngay bây giờ.' },
  'b04-c12.expl': {
    en: 'Your Horse reaches Red’s central Soldier, and your Soldier can take the Soldier in front of it.',
    vi: 'Mã của bạn với tới Tốt đầu của bên Đỏ, và Tốt của bạn ăn được quân Tốt trước mặt.',
  },
  'b04-c13.prompt': { en: 'Tap every Black piece that can capture your Soldier.', vi: 'Chạm vào mọi quân Đen có thể ăn quân Tốt của bạn.' },
  'b04-c13.expl': {
    en: 'The Soldier in front of it, the Elephant and the Cannon over the Soldier on its rank can all take it.',
    vi: 'Quân Tốt trước mặt, quân Tượng và quân Pháo qua quân Tốt trên cùng hàng đều ăn được nó.',
  },
  'b04-c14.prompt': { en: 'Tap every Red piece that can capture your central Soldier.', vi: 'Chạm vào mọi quân Đỏ có thể ăn Tốt đầu của bạn.' },
  'b04-c14.expl': {
    en: 'Red’s Horse reaches it through a free leg, and Red’s central Cannon reaches it up the file over Red’s own Soldier. Red’s other Soldiers have not crossed the river, so they cannot reach it.',
    vi: 'Mã Đỏ với tới nó qua một chân Mã trống, và Pháo đầu của bên Đỏ với tới nó theo cột, qua quân Tốt của chính bên Đỏ. Các quân Tốt Đỏ khác chưa qua sông nên không với tới được.',
  },
  'b04-c15.prompt': { en: 'Find the best capture.', vi: 'Hãy tìm nước ăn quân tốt nhất.' },
  'b04-c15.expl': {
    en: 'Over Red’s Cannon your Cannon takes the Chariot; Red’s Horse takes back, but you have won a Chariot for a Cannon.',
    vi: 'Qua quân Pháo Đỏ, Pháo của bạn ăn quân Xe; Mã Đỏ ăn lại, nhưng bạn đã đổi Pháo lấy Xe.',
  },
  'b04-c15.purpose': { en: 'Your Cannon wins a Chariot for a Cannon.', vi: 'Pháo của bạn đổi được một quân Xe.' },
  'b04-c15.key': { en: 'Red’s Horse takes your Cannon back, and you are still well ahead.', vi: 'Mã Đỏ ăn lại Pháo của bạn, nhưng bạn vẫn lợi nhiều.' },
  'b04-c15.error': { en: 'Before you capture, check what can take back.', vi: 'Trước khi ăn quân, hãy xem quân nào có thể ăn lại.' },
  'b04-c15.tempt': {
    en: 'Red’s Horse takes back on that point: you give a Cannon for a Soldier.',
    vi: 'Mã Đỏ ăn lại ở điểm đó: bạn mất Pháo để đổi lấy một quân Tốt.',
  },
  'b04-c16.prompt': { en: 'Tap every point your Elephant on file 7 can move to.', vi: 'Chạm vào mọi điểm Tượng ở cột 7 của bạn có thể đi tới.' },
  'b04-c16.expl': {
    en: 'Both eyes are free, but one of its two landing points holds your own Cannon, so only the other move remains.',
    vi: 'Cả hai mắt Tượng đều trống, nhưng một trong hai điểm đến có quân Pháo của bạn, nên chỉ còn nước đi kia.',
  },

  // ---------- New course: b05 "Check, checkmate, stalemate and results" (S3.2.a; lessons b05l1–b05l3 + check pool b05-check) ----------
  'b05.title': { en: 'Check, checkmate, stalemate and results', vi: 'Chiếu, chiếu bí, hết nước đi và kết quả' },
  'b05.desc': {
    en: 'Every way out of check, mate in one with both colours, stalemate as a loss, draws and the rules this app uses for practice games.',
    vi: 'Mọi cách thoát chiếu, chiếu bí trong một nước với cả hai bên, hết nước đi là thua, hòa cờ và các luật mà ứng dụng dùng cho ván luyện tập.',
  },
  'b05l1.title': { en: 'Check and every way out', vi: 'Chiếu và mọi cách thoát' },
  'b05l2.title': { en: 'Checkmate', vi: 'Chiếu bí' },
  'b05l3.title': { en: 'Stalemate and other results', vi: 'Hết nước đi và các kết quả khác' },
  'b05.r.mate': {
    en: 'Right: checkmate. The General is in check and has no way out, so the game is won.',
    vi: 'Đúng: chiếu bí. Tướng bị chiếu và không còn đường thoát, nên ván cờ thắng.',
  },
  'b05.r.stalemate': {
    en: 'Right: the opponent is not in check but has no legal move, and in Xiangqi that loses.',
    vi: 'Đúng: đối phương không bị chiếu nhưng hết nước đi hợp lệ, và trong cờ tướng như thế là thua.',
  },
  'b05.r.checkonly': {
    en: 'That gives check, but the General can still get out of it: the game goes on.',
    vi: 'Nước đó chiếu Tướng, nhưng Tướng vẫn thoát được: ván cờ tiếp tục.',
  },
  'b05.r.nowin': {
    en: 'After that move your opponent still has a legal move, so the game goes on.',
    vi: 'Sau nước đó đối phương vẫn còn nước đi hợp lệ, nên ván cờ tiếp tục.',
  },
  'b05l1-01.text': {
    en: 'Your General is in check: Black’s Chariot attacks it along the file. You must answer a check at once, even if another move would win a big piece. The dots show the escapes here: step aside.',
    vi: 'Tướng của bạn đang bị chiếu: Xe Đen tấn công nó theo cột. Bạn phải giải chiếu ngay, dù có nước khác ăn được quân lớn. Các chấm cho thấy đường thoát ở đây: bước sang bên.',
  },
  'b05l1-02.text': {
    en: 'A Horse check can be blocked. The Horse attacks your General through its leg point (highlighted); put any piece there and the check is gone. Here your Chariot can move onto the leg point.',
    vi: 'Chiếu bằng Mã có thể cản được. Mã tấn công Tướng của bạn qua điểm chân Mã (được tô sáng); đặt bất kỳ quân nào vào đó là hết chiếu. Ở đây Xe của bạn có thể đi vào điểm chân Mã.',
  },
  'b05l1-03.text': {
    en: 'Against a Cannon check there are extra ways out. You can put a second piece between (your Advisor or your other Cannon here), so the Cannon has two screens; you can move the screen away (the dots show your Horse’s moves, each one ends the check); or you can capture the checking Cannon. Which ways work is decided by the position, and the app shows only legal moves.',
    vi: 'Khi bị Pháo chiếu có thêm cách thoát. Bạn có thể đặt thêm một quân ở giữa (ở đây là Sĩ hoặc quân Pháo kia của bạn), để Pháo có hai ngòi; có thể đưa ngòi đi chỗ khác (các chấm là nước đi của quân Mã, nước nào cũng hết chiếu); hoặc ăn quân Pháo đang chiếu. Cách nào dùng được là do thế cờ quyết định, và ứng dụng chỉ cho đi nước hợp lệ.',
  },
  'b05l1-04.prompt': { en: 'Give check with the Chariot: attack Black’s General.', vi: 'Dùng Xe chiếu Tướng: tấn công Tướng Đen.' },
  'b05l1-04.expl': {
    en: 'Your Chariot now attacks Black’s General, so Black must answer the check on the next move.',
    vi: 'Xe của bạn giờ tấn công Tướng Đen, nên ở nước sau bên Đen phải giải chiếu.',
  },
  'b05l1-05.prompt': { en: 'Black’s Horse gives check. Get your General out of check.', vi: 'Mã Đen đang chiếu. Hãy đưa Tướng của bạn thoát chiếu.' },
  'b05l1-05.expl': {
    en: 'Either step takes your General out of the Horse’s reach, so the check is over.',
    vi: 'Bước nào cũng đưa Tướng ra khỏi tầm của Mã, nên hết bị chiếu.',
  },
  'b05l1-06.prompt': { en: 'You are in check. Capture the piece that gives check.', vi: 'Bạn đang bị chiếu. Hãy ăn quân đang chiếu.' },
  'b05l1-06.expl': {
    en: 'Your Horse takes the checking Chariot: the check ends and you win a Chariot.',
    vi: 'Mã của bạn ăn quân Xe đang chiếu: hết bị chiếu và bạn được một quân Xe.',
  },
  'b05l1-06.purpose': { en: 'Capturing the checker ends the check and wins the Chariot.', vi: 'Ăn quân đang chiếu vừa giải chiếu vừa được quân Xe.' },
  'b05l1-06.key': { en: 'Black has nothing left that can take back.', vi: 'Bên Đen không còn quân nào ăn lại được.' },
  'b05l1-06.error': { en: 'Look for a piece of yours that can take the checking piece.', vi: 'Hãy tìm quân của bạn có thể ăn quân đang chiếu.' },
  'b05l1-06.tempt': {
    en: 'Stepping aside also ends the check, but you can win the Chariot instead.',
    vi: 'Bước sang bên cũng giải được chiếu, nhưng bạn có thể ăn luôn quân Xe.',
  },
  'b05l1-07.prompt': {
    en: 'Red’s Cannon gives check. Which of these are legal ways out? Tick all of them.',
    vi: 'Pháo Đỏ đang chiếu. Những cách nào dưới đây là cách thoát chiếu hợp lệ? Hãy chọn tất cả.',
  },
  'b05l1-07.a.t': { en: 'Step your General to the side', vi: 'Đưa Tướng sang bên' },
  'b05l1-07.a': {
    en: 'Right: one point to the side is free, and the Cannon no longer reaches it.',
    vi: 'Đúng: một điểm bên cạnh còn trống, và Pháo không còn với tới đó.',
  },
  'b05l1-07.b.t': { en: 'Put your Horse between the Cannon and your General', vi: 'Đưa Mã vào giữa Pháo và Tướng' },
  'b05l1-07.b': { en: 'Right: with two pieces between them, the Cannon no longer gives check.', vi: 'Đúng: có hai quân ở giữa, Pháo không còn chiếu nữa.' },
  'b05l1-07.c.t': { en: 'Take Red’s Chariot with yours and leave the check for later', vi: 'Dùng Xe ăn Xe Đỏ và để chuyện chiếu lại sau' },
  'b05l1-07.c': {
    en: 'No: that capture leaves your General in check, so it is not a legal move.',
    vi: 'Không: nước ăn quân đó để Tướng vẫn bị chiếu, nên không hợp lệ.',
  },
  'b05l1-08.prompt': { en: 'Red to move. Get out of check without losing anything.', vi: 'Đỏ đi. Hãy thoát chiếu mà không mất quân.' },
  'b05l1-08.expl': {
    en: 'Your Chariot blocks the Horse’s leg: the check ends, and the Horse no longer reaches your Cannon either.',
    vi: 'Xe của bạn cản chân Mã: hết bị chiếu, và Mã cũng không còn với tới Pháo của bạn.',
  },
  'b05l1-08.purpose': {
    en: 'One piece on the leg point stops both the check and the attack on your Cannon.',
    vi: 'Một quân ở điểm chân Mã chặn được cả nước chiếu lẫn đòn tấn công vào Pháo của bạn.',
  },
  'b05l1-08.key': {
    en: 'Black’s Horse has to look for other squares; nothing of yours is left hanging.',
    vi: 'Mã Đen phải tìm điểm khác; không quân nào của bạn bị bỏ trống.',
  },
  'b05l1-08.error': {
    en: 'Look at the point the Horse needs to pass: what does it attack through that point?',
    vi: 'Hãy nhìn điểm mà Mã phải đi qua: qua điểm đó nó tấn công những gì?',
  },
  'b05l1-08.tempt': {
    en: 'Your General escapes, but the Horse then takes your Cannon through the same leg point.',
    vi: 'Tướng của bạn thoát được, nhưng Mã sẽ ăn Pháo của bạn qua chính điểm chân Mã đó.',
  },
  'b05l1-09.prompt': { en: 'Get out of check without losing anything.', vi: 'Hãy thoát chiếu mà không mất quân.' },
  'b05l1-09.expl': {
    en: 'Your Chariot takes the checking Chariot: the check ends and you win a Chariot.',
    vi: 'Xe của bạn ăn quân Xe đang chiếu: hết bị chiếu và bạn được một quân Xe.',
  },
  'b05l1-09.purpose': {
    en: 'Capturing the checker is the only way out that keeps all your pieces, and it wins a Chariot.',
    vi: 'Ăn quân đang chiếu là cách thoát duy nhất giữ được mọi quân, và còn được một quân Xe.',
  },
  'b05l1-09.key': { en: 'Red has nothing that can take back on that point.', vi: 'Bên Đỏ không có quân nào ăn lại được ở điểm đó.' },
  'b05l1-09.error': {
    en: 'Check every way out: which one leaves none of your pieces to be taken?',
    vi: 'Hãy xét mọi cách thoát: cách nào không để quân nào của bạn bị ăn?',
  },
  'b05l1-09.tempt': {
    en: 'Your General escapes, but Red’s Chariot then takes your Chariot along the file.',
    vi: 'Tướng của bạn thoát được, nhưng Xe Đỏ sẽ ăn Xe của bạn theo cột.',
  },
  'b05l2-01.text': {
    en: 'Checkmate: Black’s General is in check and has no legal move to get out of it. Red wins.',
    vi: 'Chiếu bí: Tướng Đen bị chiếu và không còn nước đi hợp lệ nào để thoát. Bên Đỏ thắng.',
  },
  'b05l2-02.text': {
    en: 'Not every check is good. This check does nothing: Black’s General simply steps aside (highlighted), and Red has used a whole move for nothing. Give check when it gains something.',
    vi: 'Không phải nước chiếu nào cũng tốt. Nước chiếu này chẳng được gì: Tướng Đen chỉ việc bước sang bên (được tô sáng), và bên Đỏ mất cả một nước. Hãy chiếu khi nó mang lại lợi ích.',
  },
  'b05l2-03.prompt': { en: 'Checkmate in one move with your two Chariots.', vi: 'Chiếu bí trong một nước bằng hai Xe.' },
  'b05l2-03.expl': {
    en: 'One Chariot gives check along the top edge, and the other covers the rank below, where the General would go.',
    vi: 'Một Xe chiếu theo mép trên, Xe kia khống chế hàng ngay dưới, nơi Tướng định chạy tới.',
  },
  'b05l2-04.prompt': {
    en: 'Checkmate in one move. Your General controls its whole open file: use it.',
    vi: 'Chiếu bí trong một nước. Tướng của bạn khống chế cả cột trống: hãy tận dụng điều đó.',
  },
  'b05l2-04.expl': {
    en: 'The Chariot checks along the top edge; your other Chariot covers the rank below, and your General covers the open file beside Black’s General.',
    vi: 'Xe chiếu theo mép trên; Xe kia khống chế hàng dưới, còn Tướng của bạn khống chế cột trống bên cạnh Tướng Đen.',
  },
  'b05l2-05.prompt': { en: 'Checkmate in one move with a Soldier.', vi: 'Chiếu bí trong một nước bằng quân Tốt.' },
  'b05l2-05.expl': {
    en: 'The Soldier steps up to the General and checks it; the other Soldier protects it and covers one escape, and your General covers the open file.',
    vi: 'Quân Tốt tiến sát Tướng và chiếu; quân Tốt kia bảo vệ nó và khống chế một đường thoát, còn Tướng của bạn khống chế cột trống.',
  },
  'b05l2-06.prompt': { en: 'Checkmate in one move.', vi: 'Chiếu bí trong một nước.' },
  'b05l2-06.expl': {
    en: 'A Soldier checks right next to the General, protected by the other Soldier; your Chariot and your General cover the two side points.',
    vi: 'Một quân Tốt chiếu ngay sát Tướng, được quân Tốt kia bảo vệ; Xe và Tướng của bạn khống chế hai điểm bên cạnh.',
  },
  'b05l2-06.purpose': {
    en: 'The Soldier’s check cannot be answered: no escape, no block, no capture.',
    vi: 'Nước chiếu của Tốt không thể giải: không đường thoát, không cản được, không ăn được.',
  },
  'b05l2-06.key': { en: 'Black has no legal move: the game is over.', vi: 'Bên Đen không còn nước đi hợp lệ: ván cờ kết thúc.' },
  'b05l2-06.error': {
    en: 'A mate must leave the General no move at all; check every point it could step to.',
    vi: 'Chiếu bí phải khiến Tướng không còn nước nào; hãy kiểm tra mọi điểm Tướng có thể bước tới.',
  },
  'b05l2-06.tempt': {
    en: 'That check can be met: the General takes your unprotected Chariot.',
    vi: 'Nước chiếu đó giải được: Tướng ăn quân Xe không được bảo vệ của bạn.',
  },
  'b05l2-07.prompt': { en: 'Checkmate in one move with your Horse and Cannon.', vi: 'Chiếu bí trong một nước bằng Mã và Pháo.' },
  'b05l2-07.expl': {
    en: 'The Cannon moves onto the middle file and checks over your own Horse; the Horse covers the General’s side points.',
    vi: 'Pháo vào cột giữa và chiếu qua quân Mã của bạn; quân Mã khống chế các điểm hai bên Tướng.',
  },
  'b05l2-07.purpose': {
    en: 'Your Horse is both the Cannon’s screen and the guard of the General’s escape points.',
    vi: 'Quân Mã của bạn vừa làm ngòi cho Pháo vừa canh các điểm thoát của Tướng.',
  },
  'b05l2-07.key': { en: 'Black has no legal move: the game is over.', vi: 'Bên Đen không còn nước đi hợp lệ: ván cờ kết thúc.' },
  'b05l2-07.error': { en: 'Look for a check the General can neither escape nor block.', vi: 'Hãy tìm nước chiếu mà Tướng không thoát được và không cản được.' },
  'b05l2-07.tempt': {
    en: 'That move gives no check at all: the Cannon has nothing to jump over on that file.',
    vi: 'Nước đó không chiếu: trên cột đó Pháo không có ngòi để nhảy qua.',
  },
  'b05l2-08.prompt': { en: 'Checkmate in one move with your two Cannons.', vi: 'Chiếu bí trong một nước bằng hai Pháo.' },
  'b05l2-08.expl': {
    en: 'The second Cannon joins the first on the middle file and checks over it; the General’s own Advisors block its escape.',
    vi: 'Pháo thứ hai vào cột giữa cùng Pháo thứ nhất và chiếu qua nó; chính hai quân Sĩ chặn đường thoát của Tướng.',
  },
  'b05l2-08.purpose': {
    en: 'Two Cannons on one file: the front one is the screen, the back one gives check.',
    vi: 'Hai Pháo trên một cột: Pháo trước làm ngòi, Pháo sau chiếu Tướng.',
  },
  'b05l2-08.key': { en: 'Black has no legal move: the game is over.', vi: 'Bên Đen không còn nước đi hợp lệ: ván cờ kết thúc.' },
  'b05l2-08.error': {
    en: 'Look for a check that blocks every escape, including the points the General’s own pieces fill.',
    vi: 'Hãy tìm nước chiếu chặn mọi đường thoát, kể cả các điểm do quân của chính Tướng đứng.',
  },
  'b05l2-08.tempt': {
    en: 'That check can be met: the General simply steps forward out of the line.',
    vi: 'Nước chiếu đó giải được: Tướng chỉ việc bước lên ra khỏi đường chiếu.',
  },
  'b05l2-09.prompt': { en: 'You play Black. Checkmate in one move.', vi: 'Bạn cầm quân Đen. Chiếu bí trong một nước.' },
  'b05l2-09.expl': {
    en: 'Your Cannon moves onto the middle file and checks over your Horse; the Horse covers the General’s side points.',
    vi: 'Pháo của bạn vào cột giữa và chiếu qua quân Mã; quân Mã khống chế các điểm hai bên Tướng.',
  },
  'b05l2-09.purpose': {
    en: 'Your Horse is both the Cannon’s screen and the guard of the General’s escape points.',
    vi: 'Quân Mã của bạn vừa làm ngòi cho Pháo vừa canh các điểm thoát của Tướng.',
  },
  'b05l2-09.key': { en: 'Red has no legal move: the game is over.', vi: 'Bên Đỏ không còn nước đi hợp lệ: ván cờ kết thúc.' },
  'b05l2-09.error': { en: 'Look for a check the General can neither escape nor block.', vi: 'Hãy tìm nước chiếu mà Tướng không thoát được và không cản được.' },
  'b05l2-09.tempt': { en: 'That move gives no check: the Cannon is not on the General’s file.', vi: 'Nước đó không chiếu: Pháo không ở trên cột của Tướng.' },
  'b05l3-01.text': {
    en: 'Stalemate: Black is to move and is not in check, but has no legal move. Under the course rules (the Asian Xiangqi Federation rules) a side that cannot move on its turn loses, so Red wins. This is different from Western chess, where it would be a draw.',
    vi: 'Hết nước đi: đến lượt Đen, Đen không bị chiếu nhưng không còn nước đi hợp lệ. Theo luật của khóa học (luật của Liên đoàn Cờ tướng châu Á), bên đến lượt mà không đi được thì thua, nên bên Đỏ thắng. Khác với cờ vua, nơi trường hợp này là hòa.',
  },
  'b05l3-02.text': {
    en: 'Games can also be drawn, for example by agreement, or when a position repeats and neither side breaks a rule. But checking again and again is not allowed: under the course rules a side giving perpetual check must change its moves, or it loses. Perpetually chasing an unprotected piece is forbidden too.',
    vi: 'Ván cờ cũng có thể hòa, chẳng hạn khi hai bên đồng ý, hoặc khi thế cờ lặp lại mà không bên nào phạm luật. Nhưng chiếu đi chiếu lại thì không được phép: theo luật của khóa học, bên chiếu mãi phải đổi nước, nếu không sẽ bị xử thua. Đuổi bắt mãi một quân không được bảo vệ cũng bị cấm.',
  },
  'b05l3-03.text': {
    en: 'In practice games this app uses training rules: perpetual check loses; perpetual chasing is not judged, but you may not repeat a position a third time; a full game stops after 80 of your moves or 30 moves without a capture and is then decided by material. Those results are labelled “training result”.',
    vi: 'Trong ván luyện tập, ứng dụng dùng luật tập luyện: chiếu mãi bị xử thua; đuổi bắt mãi không bị xét, nhưng bạn không được lặp lại một thế cờ lần thứ ba; một ván đầy đủ dừng sau 80 nước của bạn hoặc 30 nước không ăn quân, rồi xử theo số quân. Các kết quả đó được ghi là “kết quả tập luyện”.',
  },
  'b05l3-04.prompt': { en: 'What is the situation for your General?', vi: 'Tướng của bạn đang ở tình thế nào?' },
  'b05l3-04.a.t': { en: 'Check: you must get out of it, and you can', vi: 'Bị chiếu: bạn phải thoát chiếu, và bạn thoát được' },
  'b05l3-04.a': {
    en: 'Right: your Chariot can block the Horse’s leg point, which ends the check.',
    vi: 'Đúng: Xe của bạn có thể cản điểm chân Mã, như thế là hết chiếu.',
  },
  'b05l3-04.b.t': { en: 'Checkmate: a Horse check cannot be blocked', vi: 'Chiếu bí: chiếu bằng Mã không thể cản' },
  'b05l3-04.b': {
    en: 'No: a Horse check can be blocked on its leg point, and here your Chariot can do it.',
    vi: 'Không: chiếu bằng Mã có thể cản ở điểm chân Mã, và ở đây Xe của bạn làm được.',
  },
  'b05l3-04.c.t': { en: 'Stalemate: the game is a draw', vi: 'Hết nước đi: ván cờ hòa' },
  'b05l3-04.c': {
    en: 'No: you are in check and you have a legal move. And stalemate is never a draw in Xiangqi: it loses.',
    vi: 'Không: bạn đang bị chiếu và vẫn có nước hợp lệ. Hơn nữa trong cờ tướng hết nước đi không bao giờ là hòa: đó là thua.',
  },
  'b05l3-04.d.t': { en: 'Nothing urgent: you can make any move you like', vi: 'Không có gì gấp: bạn đi nước nào cũng được' },
  'b05l3-04.d': {
    en: 'No: you are in check, so only a move that ends the check is legal.',
    vi: 'Không: bạn đang bị chiếu, nên chỉ nước giải chiếu mới hợp lệ.',
  },
  'b05l3-05.prompt': { en: 'You play Black. Win the game in one move.', vi: 'Bạn cầm quân Đen. Hãy thắng ván cờ trong một nước.' },
  'b05l3-05.purpose': {
    en: 'Your Chariot covers the last free points of Red’s General: Red is not in check but cannot move, and loses.',
    vi: 'Xe của bạn khống chế những điểm trống cuối cùng của Tướng Đỏ: Đỏ không bị chiếu nhưng không đi được, và thua.',
  },
  'b05l3-05.key': { en: 'Red has no legal move, so the game ends with your win.', vi: 'Bên Đỏ hết nước đi, nên ván cờ kết thúc và bạn thắng.' },
  'b05l3-05.error': {
    en: 'Not only checkmate wins: look for a quiet move that leaves Red’s General with no move at all.',
    vi: 'Không chỉ chiếu bí mới thắng: hãy tìm một nước êm khiến Tướng Đỏ không còn nước nào.',
  },
  'b05l3-05.tempt': {
    en: 'That check lets Red’s General step away. A check is not always the strongest move.',
    vi: 'Nước chiếu đó để Tướng Đỏ bước đi chỗ khác. Chiếu không phải lúc nào cũng là nước mạnh nhất.',
  },
  'b05l3-06.prompt': {
    en: 'Which statements are true under the course rules? Tick all of them.',
    vi: 'Những câu nào đúng theo luật của khóa học? Hãy chọn tất cả.',
  },
  'b05l3-06.a.t': {
    en: 'A side with no legal move on its turn loses, even if it is not in check',
    vi: 'Bên đến lượt mà hết nước đi thì thua, kể cả khi không bị chiếu',
  },
  'b05l3-06.a': { en: 'Right: stalemate loses in Xiangqi.', vi: 'Đúng: trong cờ tướng, hết nước đi là thua.' },
  'b05l3-06.b.t': {
    en: 'A side may not give check forever: it must change its moves, or it loses',
    vi: 'Một bên không được chiếu mãi: phải đổi nước, nếu không sẽ thua',
  },
  'b05l3-06.b': { en: 'Right: perpetual check is forbidden.', vi: 'Đúng: chiếu mãi bị cấm.' },
  'b05l3-06.c.t': { en: 'Stalemate is a draw', vi: 'Hết nước đi là hòa' },
  'b05l3-06.c': {
    en: 'No: that is the Western chess rule. In Xiangqi the stalemated side loses.',
    vi: 'Không: đó là luật cờ vua. Trong cờ tướng, bên hết nước đi thua.',
  },
  'b05l3-06.d.t': { en: 'Checking again and again always earns at least a draw', vi: 'Chiếu đi chiếu lại luôn giành được ít nhất một ván hòa' },
  'b05l3-06.d': {
    en: 'No: repeated checking is forbidden, and the checking side must change or lose.',
    vi: 'Không: chiếu mãi bị cấm, và bên chiếu phải đổi nước hoặc thua.',
  },
  'b05l3-07.prompt': { en: 'You play Black. Checkmate in one move.', vi: 'Bạn cầm quân Đen. Chiếu bí trong một nước.' },
  'b05l3-07.expl': {
    en: 'Your Chariot checks along the file of Red’s General, and your own General covers the open file beside it: there is no way out.',
    vi: 'Xe của bạn chiếu theo cột của Tướng Đỏ, còn Tướng của bạn khống chế cột trống bên cạnh: không còn đường thoát.',
  },
  'b05l3-07.purpose': {
    en: 'The check comes along the General’s own file, and your General guards the next file.',
    vi: 'Nước chiếu đến theo chính cột của Tướng, còn Tướng của bạn canh cột bên cạnh.',
  },
  'b05l3-07.key': { en: 'Red has no legal move: the game is over.', vi: 'Bên Đỏ không còn nước đi hợp lệ: ván cờ kết thúc.' },
  'b05l3-07.error': { en: 'Look for a check the General cannot step out of.', vi: 'Hãy tìm nước chiếu mà Tướng không bước ra được.' },
  'b05l3-07.tempt': { en: 'That check lets the General step aside: the game goes on.', vi: 'Nước chiếu đó để Tướng bước sang bên: ván cờ tiếp tục.' },
  'b05l3-08.prompt': { en: 'Win the game in one move.', vi: 'Hãy thắng ván cờ trong một nước.' },
  'b05l3-08.purpose': {
    en: 'Black is left with no legal move and is not in check: under the course rules Black loses.',
    vi: 'Bên Đen không còn nước đi hợp lệ và không bị chiếu: theo luật của khóa học, bên Đen thua.',
  },
  'b05l3-08.key': { en: 'Black cannot move, so the game ends with your win.', vi: 'Bên Đen không đi được, nên ván cờ kết thúc và bạn thắng.' },
  'b05l3-08.error': {
    en: 'Look for a quiet move that takes away the General’s last free point.',
    vi: 'Hãy tìm một nước êm lấy đi điểm trống cuối cùng của Tướng.',
  },
  'b05l3-08.tempt': {
    en: 'That check lets Black’s General step to a free point: the game goes on.',
    vi: 'Nước chiếu đó để Tướng Đen bước tới một điểm trống: ván cờ tiếp tục.',
  },
  'b05-c01.prompt': { en: 'Get out of check without losing anything.', vi: 'Hãy thoát chiếu mà không mất quân.' },
  'b05-c01.expl': { en: 'Your General steps to the side, off the Cannon’s file.', vi: 'Tướng của bạn bước sang bên, ra khỏi cột của Pháo.' },
  'b05-c01.purpose': { en: 'Stepping aside ends the check and keeps every piece.', vi: 'Bước sang bên vừa giải chiếu vừa giữ được mọi quân.' },
  'b05-c01.key': { en: 'Black’s Cannon no longer gives check.', vi: 'Pháo Đen không còn chiếu nữa.' },
  'b05-c01.error': {
    en: 'Check every way out: does it leave one of your pieces to be taken?',
    vi: 'Hãy xét mọi cách thoát: cách đó có để quân nào của bạn bị ăn không?',
  },
  'b05-c01.tempt': {
    en: 'Blocking with the Chariot puts it on the Cannon’s file, and Black soon wins it.',
    vi: 'Cản bằng Xe đưa nó vào cột của Pháo, và bên Đen sẽ sớm ăn được nó.',
  },
  'b05-c02.prompt': { en: 'Get out of check without losing anything.', vi: 'Hãy thoát chiếu mà không mất quân.' },
  'b05-c02.expl': {
    en: 'Your Chariot steps onto the Horse’s leg point: the check ends and the Chariot leaves Red’s Chariot’s line.',
    vi: 'Xe của bạn đi vào điểm chân Mã: hết bị chiếu và Xe cũng rời khỏi đường của Xe Đỏ.',
  },
  'b05-c02.purpose': { en: 'Blocking the leg ends the check and saves your Chariot.', vi: 'Cản chân Mã vừa giải chiếu vừa cứu được Xe của bạn.' },
  'b05-c02.key': { en: 'Red’s Horse no longer gives check.', vi: 'Mã Đỏ không còn chiếu nữa.' },
  'b05-c02.error': {
    en: 'Check every way out: does it leave one of your pieces to be taken?',
    vi: 'Hãy xét mọi cách thoát: cách đó có để quân nào của bạn bị ăn không?',
  },
  'b05-c02.tempt': { en: 'Your General escapes, but Red’s Chariot then takes your Chariot.', vi: 'Tướng của bạn thoát được, nhưng Xe Đỏ sẽ ăn Xe của bạn.' },
  'b05-c03.prompt': { en: 'Find the best capture.', vi: 'Hãy tìm nước ăn quân tốt nhất.' },
  'b05-c03.expl': { en: 'Your Horse takes the checking Chariot.', vi: 'Mã của bạn ăn quân Xe đang chiếu.' },
  'b05-c03.purpose': { en: 'Capturing the checker ends the check and wins a Chariot.', vi: 'Ăn quân đang chiếu vừa giải chiếu vừa được quân Xe.' },
  'b05-c03.key': { en: 'Black cannot take back on that point.', vi: 'Bên Đen không ăn lại được ở điểm đó.' },
  'b05-c03.error': { en: 'Look for a piece of yours that can take the checking piece.', vi: 'Hãy tìm quân của bạn có thể ăn quân đang chiếu.' },
  'b05-c03.tempt': {
    en: 'That blocks the check, but the Chariot then wins a piece. Capture the checker instead.',
    vi: 'Nước đó cản được chiếu, nhưng sau đó Xe sẽ ăn được một quân. Hãy ăn quân đang chiếu.',
  },
  'b05-c04.prompt': {
    en: 'Which of these are legal ways out of check? Tick all of them.',
    vi: 'Những cách nào dưới đây là cách thoát chiếu hợp lệ? Hãy chọn tất cả.',
  },
  'b05-c04.a.t': { en: 'Put your Horse between the Chariot and your General', vi: 'Đưa Mã vào giữa Xe và Tướng' },
  'b05-c04.a': { en: 'Right: a piece between them blocks the Chariot’s check.', vi: 'Đúng: một quân ở giữa chặn được nước chiếu của Xe.' },
  'b05-c04.b.t': { en: 'Step your General off the edge', vi: 'Đưa Tướng rời khỏi mép bàn cờ' },
  'b05-c04.b': { en: 'Right: one point ahead of your General is free.', vi: 'Đúng: điểm phía trước Tướng của bạn còn trống.' },
  'b05-c04.c.t': { en: 'Take Red’s Horse with your Chariot', vi: 'Dùng Xe ăn Mã Đỏ' },
  'b05-c04.c': {
    en: 'No: that capture leaves your General in check, so it is not legal.',
    vi: 'Không: nước ăn quân đó để Tướng vẫn bị chiếu, nên không hợp lệ.',
  },
  'b05-c05.prompt': {
    en: 'You are in check. Can your Chariot take Black’s Chariot now?',
    vi: 'Bạn đang bị chiếu. Xe của bạn có ăn được Xe Đen ngay bây giờ không?',
  },
  'b05-c05.a.t': { en: 'No: that capture does not end the check', vi: 'Không: nước ăn quân đó không giải được chiếu' },
  'b05-c05.a': {
    en: 'Right: while you are in check, only moves that end the check are legal.',
    vi: 'Đúng: khi đang bị chiếu, chỉ nước giải chiếu mới hợp lệ.',
  },
  'b05-c05.b.t': { en: 'Yes: a Chariot is worth more than answering the check', vi: 'Có: một quân Xe đáng giá hơn việc giải chiếu' },
  'b05-c05.b': { en: 'No: a check must be answered first, whatever you could win.', vi: 'Không: phải giải chiếu trước, dù có thể ăn được gì.' },
  'b05-c05.c.t': { en: 'Yes: the check can wait one move', vi: 'Có: chuyện chiếu có thể chờ một nước' },
  'b05-c05.c': {
    en: 'No: a check can never wait. A move that leaves your General in check is illegal.',
    vi: 'Không: chiếu không bao giờ chờ được. Nước để Tướng vẫn bị chiếu là không hợp lệ.',
  },
  'b05-c06.prompt': { en: 'Checkmate in one move.', vi: 'Chiếu bí trong một nước.' },
  'b05-c06.expl': {
    en: 'The Chariot checks along the General’s file; your own General covers the open file beside it, and the General cannot reach the Chariot to take it.',
    vi: 'Xe chiếu theo cột của Tướng; Tướng của bạn khống chế cột trống bên cạnh, và Tướng Đen không với tới Xe để ăn nó.',
  },
  'b05-c06.purpose': {
    en: 'The General has no free point to step to and cannot take the Chariot.',
    vi: 'Tướng không còn điểm trống nào để bước tới và không ăn được Xe.',
  },
  'b05-c06.key': { en: 'Black has no legal move: the game is over.', vi: 'Bên Đen không còn nước đi hợp lệ: ván cờ kết thúc.' },
  'b05-c06.error': {
    en: 'A mate must leave the General no move at all; check every point and every capture.',
    vi: 'Chiếu bí phải khiến Tướng không còn nước nào; hãy kiểm tra mọi điểm và mọi nước ăn quân.',
  },
  'b05-c06.tempt': { en: 'That check can be met: an Advisor takes your Chariot.', vi: 'Nước chiếu đó giải được: một quân Sĩ ăn Xe của bạn.' },
  'b05-c07.prompt': { en: 'Checkmate in one move.', vi: 'Chiếu bí trong một nước.' },
  'b05-c07.expl': {
    en: 'Your Chariot checks along the General’s file; the General may not leave its palace to take it, and its own Advisors fill the points beside it.',
    vi: 'Xe của bạn chiếu theo cột của Tướng; Tướng không được ra khỏi cung để ăn nó, còn hai quân Sĩ chiếm các điểm bên cạnh.',
  },
  'b05-c07.purpose': { en: 'The General is shut in by the palace edge and its own Advisors.', vi: 'Tướng bị mép cung và chính hai quân Sĩ của nó giam lại.' },
  'b05-c07.key': { en: 'Red has no legal move: the game is over.', vi: 'Bên Đỏ không còn nước đi hợp lệ: ván cờ kết thúc.' },
  'b05-c07.error': { en: 'Look for a check the General cannot step out of.', vi: 'Hãy tìm nước chiếu mà Tướng không bước ra được.' },
  'b05-c07.tempt': { en: 'That check can be met: the General steps back out of it.', vi: 'Nước chiếu đó giải được: Tướng lùi lại tránh chiếu.' },
  'b05-c08.prompt': { en: 'Checkmate in one move.', vi: 'Chiếu bí trong một nước.' },
  'b05-c08.expl': {
    en: 'The Cannon checks along the top edge over your Horse; the Horse covers the point below the General and your General covers the open file beside it.',
    vi: 'Pháo chiếu theo mép trên qua quân Mã của bạn; quân Mã khống chế điểm dưới Tướng, còn Tướng của bạn khống chế cột trống bên cạnh.',
  },
  'b05-c08.purpose': { en: 'Your Horse is the screen and also guards an escape point.', vi: 'Quân Mã của bạn làm ngòi và còn canh một điểm thoát.' },
  'b05-c08.key': { en: 'Black has no legal move: the game is over.', vi: 'Bên Đen không còn nước đi hợp lệ: ván cờ kết thúc.' },
  'b05-c08.error': { en: 'Look for a check that also uses your Horse and your General.', vi: 'Hãy tìm nước chiếu tận dụng cả quân Mã và Tướng của bạn.' },
  'b05-c08.tempt': { en: 'That Horse check can be met: the General steps away from it.', vi: 'Nước chiếu bằng Mã đó giải được: Tướng bước tránh đi.' },
  'b05-c09.prompt': { en: 'Is your General checkmated?', vi: 'Tướng của bạn có bị chiếu bí không?' },
  'b05-c09.a.t': { en: 'No: blocking the Horse’s leg ends the check', vi: 'Không: cản chân Mã là hết chiếu' },
  'b05-c09.a': { en: 'Right: your Cannon can move onto the leg point.', vi: 'Đúng: Pháo của bạn có thể đi vào điểm chân Mã.' },
  'b05-c09.b.t': { en: 'Yes: a Horse check cannot be blocked', vi: 'Có: chiếu bằng Mã không thể cản' },
  'b05-c09.b': { en: 'No: a piece on the Horse’s leg point blocks its check.', vi: 'Không: một quân ở điểm chân Mã sẽ cản được nước chiếu của nó.' },
  'b05-c09.c.t': { en: 'No: you may even take Red’s Chariot first', vi: 'Không: bạn còn có thể ăn Xe Đỏ trước' },
  'b05-c09.c': {
    en: 'No: while in check you must end the check; no other move is legal.',
    vi: 'Không: khi bị chiếu bạn phải giải chiếu; không nước nào khác hợp lệ.',
  },
  'b05-c10.prompt': { en: 'Win the game in one move.', vi: 'Hãy thắng ván cờ trong một nước.' },
  'b05-c10.purpose': {
    en: 'The Chariot checks along the General’s file, and your own General covers the neighbouring file: checkmate.',
    vi: 'Xe chiếu theo cột của Tướng, còn Tướng của bạn khống chế cột bên cạnh: chiếu bí.',
  },
  'b05-c10.key': { en: 'Black has no legal move: the game is over.', vi: 'Bên Đen không còn nước đi hợp lệ: ván cờ kết thúc.' },
  'b05-c10.error': { en: 'Look for a check that also uses your own General.', vi: 'Hãy tìm nước chiếu tận dụng cả Tướng của bạn.' },
  'b05-c10.tempt': {
    en: 'Taking the Advisor gives check, but the General simply takes your Chariot back.',
    vi: 'Ăn Sĩ thì chiếu được, nhưng Tướng chỉ việc ăn lại Xe của bạn.',
  },
  'b05-c11.prompt': { en: 'Win the game in one move.', vi: 'Hãy thắng ván cờ trong một nước.' },
  'b05-c11.purpose': {
    en: 'Black is left with no legal move and is not in check: under the course rules Black loses.',
    vi: 'Bên Đen không còn nước đi hợp lệ và không bị chiếu: theo luật của khóa học, bên Đen thua.',
  },
  'b05-c11.key': { en: 'Black cannot move, so the game ends with your win.', vi: 'Bên Đen không đi được, nên ván cờ kết thúc và bạn thắng.' },
  'b05-c11.error': {
    en: 'Look for a quiet move that takes away the General’s last free point.',
    vi: 'Hãy tìm một nước êm lấy đi điểm trống cuối cùng của Tướng.',
  },
  'b05-c11.tempt': {
    en: 'That check can be met: Black’s General takes your unprotected Chariot.',
    vi: 'Nước chiếu đó giải được: Tướng Đen ăn quân Xe không được bảo vệ của bạn.',
  },
  'b05-c12.prompt': { en: 'Win the game in one move.', vi: 'Hãy thắng ván cờ trong một nước.' },
  'b05-c12.purpose': {
    en: 'Red is left with no legal move and is not in check: under the course rules Red loses.',
    vi: 'Bên Đỏ không còn nước đi hợp lệ và không bị chiếu: theo luật của khóa học, bên Đỏ thua.',
  },
  'b05-c12.key': { en: 'Red cannot move, so the game ends with your win.', vi: 'Bên Đỏ không đi được, nên ván cờ kết thúc và bạn thắng.' },
  'b05-c12.error': {
    en: 'Look for a quiet move that takes away the General’s last free points.',
    vi: 'Hãy tìm một nước êm lấy đi những điểm trống cuối cùng của Tướng.',
  },
  'b05-c12.tempt': { en: 'That check can be met: Red’s General takes your Chariot.', vi: 'Nước chiếu đó giải được: Tướng Đỏ ăn Xe của bạn.' },
  'b05-c13.prompt': {
    en: 'On its turn, your opponent has no legal move and is not in check. What is the result under the course rules?',
    vi: 'Đến lượt đối phương, họ không còn nước đi hợp lệ và không bị chiếu. Theo luật của khóa học, kết quả là gì?',
  },
  'b05-c13.a.t': { en: 'You win', vi: 'Bạn thắng' },
  'b05-c13.a': { en: 'Right: a side that cannot move on its turn loses.', vi: 'Đúng: bên đến lượt mà không đi được thì thua.' },
  'b05-c13.b.t': { en: 'A draw', vi: 'Hòa' },
  'b05-c13.b': {
    en: 'No: that is the Western chess rule; in Xiangqi it is a loss for the side that cannot move.',
    vi: 'Không: đó là luật cờ vua; trong cờ tướng, bên không đi được bị thua.',
  },
  'b05-c13.c.t': { en: 'Your opponent passes, and you move again', vi: 'Đối phương bỏ lượt, và bạn đi tiếp' },
  'b05-c13.c': { en: 'No: there is no passing; the game ends with your win.', vi: 'Không: không có chuyện bỏ lượt; ván cờ kết thúc và bạn thắng.' },
  'b05-c14.prompt': {
    en: 'Red checks your General with the same Chariot moves again and again, and you keep stepping aside. What happens under the course rules?',
    vi: 'Bên Đỏ dùng Xe chiếu Tướng của bạn bằng cùng những nước đi, lặp đi lặp lại, còn bạn cứ bước sang bên. Theo luật của khóa học, điều gì xảy ra?',
  },
  'b05-c14.a.t': { en: 'Red must change its moves, or Red loses', vi: 'Bên Đỏ phải đổi nước, nếu không bên Đỏ thua' },
  'b05-c14.a': { en: 'Right: perpetual check is forbidden.', vi: 'Đúng: chiếu mãi bị cấm.' },
  'b05-c14.b.t': { en: 'The game is drawn: Red may check for ever', vi: 'Ván cờ hòa: bên Đỏ được chiếu mãi' },
  'b05-c14.b': {
    en: 'No: endless checking is not a way to draw; the checking side must change or lose.',
    vi: 'Không: chiếu mãi không phải cách để hòa; bên chiếu phải đổi nước hoặc thua.',
  },
  'b05-c14.c.t': { en: 'You lose, because you are always in check', vi: 'Bạn thua, vì lúc nào bạn cũng bị chiếu' },
  'b05-c14.c': {
    en: 'No: being checked is not losing. As long as you can escape, the game goes on, and Red may not repeat the checks for ever.',
    vi: 'Không: bị chiếu chưa phải là thua. Chừng nào còn thoát được thì ván cờ còn tiếp tục, và bên Đỏ không được chiếu mãi.',
  },
  'b05-c15.prompt': { en: 'What is the situation for your General?', vi: 'Tướng của bạn đang ở tình thế nào?' },
  'b05-c15.a.t': { en: 'Check: you must end it with this move', vi: 'Bị chiếu: bạn phải giải chiếu ở nước này' },
  'b05-c15.a': {
    en: 'Right: Black’s Cannon checks over your Horse, and you have several ways out.',
    vi: 'Đúng: Pháo Đen chiếu qua quân Mã của bạn, và bạn có nhiều cách thoát.',
  },
  'b05-c15.b.t': { en: 'Nothing urgent: you can take Black’s Chariot first', vi: 'Không có gì gấp: bạn có thể ăn Xe Đen trước' },
  'b05-c15.b': { en: 'No: you are in check, so only moves that end the check are legal.', vi: 'Không: bạn đang bị chiếu, nên chỉ nước giải chiếu mới hợp lệ.' },
  'b05-c15.c.t': { en: 'Stalemate: the game is a draw', vi: 'Hết nước đi: ván cờ hòa' },
  'b05-c15.c': {
    en: 'No: you have legal moves, and stalemate would be a loss, never a draw.',
    vi: 'Không: bạn còn nước đi hợp lệ, và hết nước đi là thua, không bao giờ là hòa.',
  },
  'b05-c16.prompt': {
    en: 'Which statements are true under the course rules? Tick all of them.',
    vi: 'Những câu nào đúng theo luật của khóa học? Hãy chọn tất cả.',
  },
  'b05-c16.a.t': { en: 'The players may agree to a draw', vi: 'Hai người chơi có thể đồng ý hòa' },
  'b05-c16.a': { en: 'Right: a draw by agreement is allowed.', vi: 'Đúng: hòa do hai bên đồng ý là được phép.' },
  'b05-c16.b.t': { en: 'A General that is in check and cannot escape has lost', vi: 'Tướng bị chiếu mà không thoát được là thua' },
  'b05-c16.b': { en: 'Right: that is checkmate.', vi: 'Đúng: đó là chiếu bí.' },
  'b05-c16.c.t': { en: 'A side left with no legal move gets a draw', vi: 'Bên hết nước đi thì được hòa' },
  'b05-c16.c': { en: 'No: a side with no legal move on its turn loses.', vi: 'Không: bên đến lượt mà hết nước đi thì thua.' },
  'b05-c16.d.t': { en: 'Giving check is always a good move', vi: 'Chiếu Tướng luôn là nước tốt' },
  'b05-c16.d': {
    en: 'No: a check the General simply steps out of can waste a move.',
    vi: 'Không: một nước chiếu mà Tướng chỉ việc bước tránh có thể làm phí một nước.',
  },

  // ---------- New course: b06 "Threatened, undefended and defended pieces" (S3.2.b; lessons b06l1–b06l3 + check pool b06-check) ----------
  'b06.title': { en: 'Threatened, undefended and defended pieces', vi: 'Quân bị tấn công, quân không được bảo vệ và quân được bảo vệ' },
  'b06.desc': {
    en: 'See every piece that is attacked, tell a free piece from a defended one, and save a threatened piece without losing anything.',
    vi: 'Nhìn ra mọi quân đang bị tấn công, phân biệt quân ăn không mất gì với quân được bảo vệ, và cứu một quân bị đe dọa mà không mất gì.',
  },
  'b06l1.title': { en: 'What is attacked?', vi: 'Quân nào bị tấn công?' },
  'b06l2.title': { en: 'Defended or hanging?', vi: 'Được bảo vệ hay bỏ ngỏ?' },
  'b06l3.title': { en: 'Saving a threatened piece', vi: 'Cứu một quân bị đe dọa' },
  'b06l1-01.text': {
    en: 'A piece is attacked when the other side could capture it on its next move. Black’s Chariot attacks your Horse along the file and your Cannon along the rank (highlighted). Your Chariot is not attacked: no Black piece can reach it.',
    vi: 'Một quân bị tấn công khi bên kia có thể ăn nó ở nước đi tới. Xe Đen tấn công Mã của bạn theo cột và Pháo của bạn theo hàng ngang (được tô sáng). Xe của bạn không bị tấn công: không quân Đen nào với tới nó.',
  },
  'b06l1-02.text': {
    en: 'Look behind the screen. Your Soldier stands in front of Black’s Cannon, and that Soldier is exactly the screen a Cannon needs: the Cannon attacks your Chariot behind it (highlighted). A Cannon with one piece in front of it is dangerous, not blocked.',
    vi: 'Hãy nhìn ra sau ngòi. Quân Tốt của bạn đứng trước Pháo Đen, và quân Tốt đó chính là ngòi mà Pháo cần: Pháo tấn công Xe của bạn ở phía sau (được tô sáng). Pháo có đúng một quân đứng trước là nguy hiểm, không phải bị chặn.',
  },
  'b06l1-03.text': {
    en: 'A hobbled Horse does nothing in that direction. Black’s Horse attacks your Cannon, but not your Chariot: its own Soldier stands on the leg point it would jump past (highlighted). A blocked leg point means the Horse neither attacks nor defends that way.',
    vi: 'Mã bị cản thì không làm được gì theo hướng đó. Mã Đen tấn công Pháo của bạn, nhưng không tấn công Xe: quân Tốt của chính nó đứng ở điểm chân Mã mà nó phải đi qua (được tô sáng). Chân Mã bị chặn nghĩa là Mã không tấn công cũng không bảo vệ theo hướng ấy.',
  },
  'b06l1-04.prompt': { en: 'Tap every one of your pieces that Black can capture now.', vi: 'Chạm vào mọi quân của bạn mà bên Đen ăn được ngay bây giờ.' },
  'b06l1-04.expl': {
    en: 'Black’s Chariot attacks your Horse down the file and your Soldier along the rank; Black’s Horse attacks that Soldier too. Your Chariot and your Cannon are out of reach.',
    vi: 'Xe Đen tấn công Mã của bạn theo cột và quân Tốt của bạn theo hàng ngang; Mã Đen cũng tấn công quân Tốt đó. Xe và Pháo của bạn nằm ngoài tầm.',
  },
  'b06l1-05.prompt': { en: 'Tap every one of your pieces that Red can capture now.', vi: 'Chạm vào mọi quân của bạn mà bên Đỏ ăn được ngay bây giờ.' },
  'b06l1-05.expl': {
    en: 'Red’s Chariot attacks your Horse along the file, and Red’s Cannon attacks your Chariot over Red’s own Soldier, its screen. Your Cannon is out of reach.',
    vi: 'Xe Đỏ tấn công Mã của bạn theo cột, và Pháo Đỏ tấn công Xe của bạn qua quân Tốt của chính bên Đỏ, là ngòi của nó. Pháo của bạn nằm ngoài tầm.',
  },
  'b06l1-06.prompt': { en: 'Tap every one of your pieces that Black can capture now.', vi: 'Chạm vào mọi quân của bạn mà bên Đen ăn được ngay bây giờ.' },
  'b06l1-06.expl': {
    en: 'Black’s Cannon attacks your Horse over your Soldier, and Black’s Chariot and Horse both attack your Soldier on the edge. Your Chariot is safe: Black’s own Soldier blocks the Horse’s leg point.',
    vi: 'Pháo Đen tấn công Mã của bạn qua quân Tốt của bạn, còn Xe Đen và Mã Đen cùng tấn công quân Tốt ở biên của bạn. Xe của bạn an toàn: quân Tốt của chính bên Đen chặn điểm chân Mã.',
  },
  'b06l1-07.prompt': { en: 'How many of your pieces can Red capture now?', vi: 'Bên Đỏ ăn được bao nhiêu quân của bạn ngay bây giờ?' },
  'b06l1-07.a.t': { en: 'Two', vi: 'Hai' },
  'b06l1-07.a': {
    en: 'Right: Red’s Chariot attacks your Cannon, and Red’s Cannon attacks your Horse over Red’s Soldier.',
    vi: 'Đúng: Xe Đỏ tấn công Pháo của bạn, và Pháo Đỏ tấn công Mã của bạn qua quân Tốt Đỏ.',
  },
  'b06l1-07.b.t': { en: 'One', vi: 'Một' },
  'b06l1-07.b': {
    en: 'No: you missed Red’s Cannon. The Soldier in front of it is its screen, so it attacks your Horse behind.',
    vi: 'Không: bạn bỏ sót Pháo Đỏ. Quân Tốt trước mặt nó là ngòi, nên nó tấn công Mã của bạn ở phía sau.',
  },
  'b06l1-07.c.t': { en: 'Three', vi: 'Ba' },
  'b06l1-07.c': {
    en: 'No: Red’s Horse cannot reach your Chariot. Red’s own Soldier stands on its leg point.',
    vi: 'Không: Mã Đỏ không với tới Xe của bạn. Quân Tốt của chính bên Đỏ đứng ở điểm chân Mã.',
  },
  'b06l1-08.prompt': { en: 'Tap every one of your pieces that Red can capture now.', vi: 'Chạm vào mọi quân của bạn mà bên Đỏ ăn được ngay bây giờ.' },
  'b06l1-08.expl': {
    en: 'Red’s Cannon attacks your Horse over Red’s Soldier, and Red’s Chariot attacks your Soldier on the edge file. Red’s Horse cannot reach your Elephant: your Cannon stands on its leg point.',
    vi: 'Pháo Đỏ tấn công Mã của bạn qua quân Tốt Đỏ, và Xe Đỏ tấn công quân Tốt của bạn ở cột biên. Mã Đỏ không với tới Tượng của bạn: Pháo của bạn đứng ở điểm chân Mã.',
  },
  'b06l2-01.text': {
    en: 'Attacked is not the whole story: count who can take back. Your Chariot attacks two pieces. The Horse is defended: if you take it, Black’s Chariot takes back, and you have given a Chariot for a Horse. The Soldier on the edge has no defender at all. A piece like that is hanging: you can take it for free.',
    vi: 'Bị tấn công chưa phải là tất cả: hãy đếm xem ai ăn lại được. Xe của bạn tấn công hai quân. Quân Mã được bảo vệ: nếu bạn ăn nó, Xe Đen ăn lại, và bạn đã đổi Xe lấy Mã. Quân Tốt ở biên không có quân nào bảo vệ. Quân như vậy là quân bỏ ngỏ: bạn ăn được mà không mất gì.',
  },
  'b06l2-02.text': {
    en: 'Defended does not mean safe. Your Horse attacks Black’s Chariot, and Black’s Advisor defends it. Take it anyway: the Advisor takes your Horse back, but you have won a Chariot for a Horse. When the attacker is worth less than the target, a defender does not save it.',
    vi: 'Được bảo vệ không có nghĩa là an toàn. Mã của bạn tấn công Xe Đen, và Sĩ Đen bảo vệ nó. Cứ ăn đi: Sĩ ăn lại Mã của bạn, nhưng bạn đã được Xe mà chỉ mất Mã. Khi quân tấn công rẻ hơn quân bị tấn công, quân bảo vệ không cứu được nó.',
  },
  'b06l2-03.text': {
    en: 'A pinned piece does not defend. Black’s Advisor seems to protect the Horse, but your Chariot on the middle file pins it: if the Advisor left that file, your Chariot would attack Black’s General, so the recapture is illegal. Your other Chariot can take the Horse for free.',
    vi: 'Quân bị ghim thì không bảo vệ được. Sĩ Đen có vẻ bảo vệ quân Mã, nhưng Xe của bạn ở cột giữa ghim nó: nếu Sĩ rời cột đó, Xe của bạn sẽ tấn công Tướng Đen, nên nước ăn lại là không hợp lệ. Xe còn lại của bạn ăn được quân Mã mà không mất gì.',
  },
  'b06l2-04.prompt': {
    en: 'Tap every Black piece you can capture for free (nothing can take back).',
    vi: 'Chạm vào mọi quân Đen mà bạn ăn được không mất gì (không quân nào ăn lại được).',
  },
  'b06l2-04.expl': {
    en: 'Your Chariot attacks the Horse and the Cannon. Nothing defends the Horse, but Black’s Chariot defends the Cannon along the file.',
    vi: 'Xe của bạn tấn công quân Mã và quân Pháo. Không quân nào bảo vệ quân Mã, nhưng Xe Đen bảo vệ quân Pháo theo cột.',
  },
  'b06l2-05.prompt': {
    en: 'Tap every Red piece you can capture for free (nothing can take back).',
    vi: 'Chạm vào mọi quân Đỏ mà bạn ăn được không mất gì (không quân nào ăn lại được).',
  },
  'b06l2-05.expl': {
    en: 'Your Chariot attacks the Cannon and a Soldier. Nothing defends the Cannon; the Soldier beside it defends that Soldier, because a Soldier across the river also moves sideways.',
    vi: 'Xe của bạn tấn công quân Pháo và một quân Tốt. Không quân nào bảo vệ quân Pháo; quân Tốt đứng cạnh bảo vệ quân Tốt kia, vì Tốt đã qua sông đi ngang được.',
  },
  'b06l2-06.prompt': {
    en: 'Black’s Horse is defended by Black’s Chariot. Find the capture that wins material.',
    vi: 'Mã Đen được Xe Đen bảo vệ. Hãy tìm nước ăn quân được lợi.',
  },
  'b06l2-06.purpose': { en: 'The Cannon has no defender, so you win it for nothing.', vi: 'Quân Pháo không có quân bảo vệ, nên bạn được nó mà không mất gì.' },
  'b06l2-06.key': { en: 'No Black piece can take back on that point.', vi: 'Không quân Đen nào ăn lại được ở điểm đó.' },
  'b06l2-06.error': {
    en: 'Before you capture, count the defenders: take the piece nobody can take back.',
    vi: 'Trước khi ăn, hãy đếm quân bảo vệ: ăn quân mà không ai ăn lại được.',
  },
  'b06l2-06.tempt': { en: 'Black’s Chariot takes back: you give your Chariot for a Horse.', vi: 'Xe Đen ăn lại: bạn mất Xe để đổi lấy một quân Mã.' },
  'b06l2-06.expl': {
    en: 'Your Chariot takes the undefended Cannon. Taking the Horse would lose your Chariot to Black’s Chariot.',
    vi: 'Xe của bạn ăn quân Pháo không được bảo vệ. Nếu ăn quân Mã, bạn sẽ mất Xe vào tay Xe Đen.',
  },
  'b06l2-07.prompt': {
    en: 'Your Horse attacks Red’s Chariot, which Red’s Advisor defends. What should you do?',
    vi: 'Mã của bạn tấn công Xe Đỏ, quân được Sĩ Đỏ bảo vệ. Bạn nên làm gì?',
  },
  'b06l2-07.a.t': { en: 'Take the Chariot', vi: 'Ăn quân Xe' },
  'b06l2-07.a': { en: 'Right: the Advisor takes back, but you have given a Horse for a Chariot.', vi: 'Đúng: Sĩ ăn lại, nhưng bạn chỉ mất Mã mà được Xe.' },
  'b06l2-07.b.t': { en: 'Leave it: a defended piece cannot be won', vi: 'Để yên: quân được bảo vệ thì không ăn được' },
  'b06l2-07.b': {
    en: 'No: the defender only takes your Horse back. A Horse for a Chariot is still a big gain.',
    vi: 'Không: quân bảo vệ chỉ ăn lại được Mã của bạn. Mất Mã được Xe vẫn là lợi lớn.',
  },
  'b06l2-07.c.t': { en: 'Take the Soldier instead', vi: 'Ăn quân Tốt thay vào đó' },
  'b06l2-07.c': {
    en: 'No: Red’s Cannon takes back over its other Soldier, and you lose your Horse for a Soldier.',
    vi: 'Không: Pháo Đỏ ăn lại qua quân Tốt còn lại, và bạn mất Mã chỉ để được một quân Tốt.',
  },
  'b06l2-08.prompt': { en: 'Which Black piece can you capture for free?', vi: 'Bạn ăn được quân Đen nào mà không mất gì?' },
  'b06l2-08.a.t': { en: 'None of them', vi: 'Không quân nào' },
  'b06l2-08.a': {
    en: 'Right: Black’s Cannon defends the Elephant over the Horse, and your Horse cannot move: it is pinned to your General.',
    vi: 'Đúng: Pháo Đen bảo vệ quân Tượng qua quân Mã, còn Mã của bạn không đi được: nó bị ghim vào Tướng của bạn.',
  },
  'b06l2-08.b.t': { en: 'Black’s Elephant', vi: 'Tượng Đen' },
  'b06l2-08.b': {
    en: 'No: Black’s Cannon takes back, jumping over its own Horse, which is its screen. You would lose your Chariot for an Elephant.',
    vi: 'Không: Pháo Đen ăn lại bằng cách nhảy qua quân Mã của chính nó, là ngòi của nó. Bạn sẽ mất Xe để đổi lấy Tượng.',
  },
  'b06l2-08.c.t': { en: 'Black’s Soldier', vi: 'Tốt Đen' },
  'b06l2-08.c': {
    en: 'No: only your Horse could reach it, and your Horse is pinned. If it moved, Black’s Chariot would attack your General, so the capture is illegal.',
    vi: 'Không: chỉ Mã của bạn với tới được, mà Mã đang bị ghim. Nếu nó đi, Xe Đen sẽ tấn công Tướng của bạn, nên nước ăn đó không hợp lệ.',
  },
  'b06l3-01.text': {
    en: 'When one of your pieces is attacked, you have four answers: move it away (the dots show your Horse’s moves), defend it, block the line of attack, or make a bigger threat of your own. Whichever you choose, check that nothing is left hanging afterwards.',
    vi: 'Khi một quân của bạn bị tấn công, bạn có bốn cách đáp: đưa nó đi chỗ khác (các chấm là nước đi của Mã), bảo vệ nó, chặn đường tấn công, hoặc tạo một đe dọa lớn hơn. Chọn cách nào thì cũng hãy kiểm tra xem sau đó có quân nào bị bỏ ngỏ không.',
  },
  'b06l3-02.text': {
    en: 'Defending is not always enough. Black’s Horse attacks your Chariot. Your Advisor defends it, but losing a Chariot for a Horse is still a bad trade. Against a cheaper attacker, move the piece away (the dots).',
    vi: 'Bảo vệ không phải lúc nào cũng đủ. Mã Đen tấn công Xe của bạn. Sĩ của bạn bảo vệ nó, nhưng mất Xe để được Mã vẫn là đổi thiệt. Khi quân tấn công rẻ hơn, hãy đưa quân của bạn đi chỗ khác (các chấm).',
  },
  'b06l3-03.prompt': {
    en: 'Black’s Chariot attacks your Cannon. Move the Cannon to a safe point.',
    vi: 'Xe Đen tấn công Pháo của bạn. Hãy đưa Pháo tới một điểm an toàn.',
  },
  'b06l3-03.expl': {
    en: 'Off the file, your Cannon is out of the Chariot’s reach, and no other Black piece attacks it.',
    vi: 'Ra khỏi cột đó, Pháo của bạn nằm ngoài tầm của Xe, và không quân Đen nào khác tấn công nó.',
  },
  'b06l3-04.prompt': {
    en: 'Red’s Chariot attacks your Horse. Save it: move it or defend it.',
    vi: 'Xe Đỏ tấn công Mã của bạn. Hãy cứu nó: đưa nó đi hoặc bảo vệ nó.',
  },
  'b06l3-04.expl': {
    en: 'A Horse off the Chariot’s file is safe, and so is a Horse your Chariot defends: Red would give a Chariot for a Horse.',
    vi: 'Mã ra khỏi cột của Xe thì an toàn, và Mã được Xe của bạn bảo vệ cũng vậy: bên Đỏ sẽ phải đổi Xe lấy Mã.',
  },
  'b06l3-05.prompt': {
    en: 'Black’s Cannon attacks your Chariot. Save it without losing anything.',
    vi: 'Pháo Đen tấn công Xe của bạn. Hãy cứu nó mà không mất gì.',
  },
  'b06l3-05.purpose': {
    en: 'After your move, Black’s Cannon can no longer take your Chariot.',
    vi: 'Sau nước đi của bạn, Pháo Đen không còn ăn được Xe của bạn.',
  },
  'b06l3-05.key': { en: 'Black has no capture that wins material.', vi: 'Bên Đen không có nước ăn quân nào được lợi.' },
  'b06l3-05.error': {
    en: 'Your Horse defends the Chariot, but a Cannon for a Chariot still wins for Black. Move the Chariot off the file, or take the screen away.',
    vi: 'Mã của bạn bảo vệ Xe, nhưng đổi Pháo lấy Xe thì bên Đen vẫn lợi. Hãy đưa Xe ra khỏi cột, hoặc đưa ngòi đi.',
  },
  'b06l3-05.tempt': {
    en: 'Your Chariot is still on the file behind your Soldier: the Cannon jumps over the Soldier and takes it.',
    vi: 'Xe của bạn vẫn ở trên cột, phía sau quân Tốt: Pháo nhảy qua quân Tốt và ăn nó.',
  },
  'b06l3-05.expl': {
    en: 'Moving the Chariot sideways ends the attack, and so does moving the Soldier that is the Cannon’s screen.',
    vi: 'Đưa Xe sang ngang là hết bị tấn công, và đưa quân Tốt đang làm ngòi cho Pháo đi chỗ khác cũng vậy.',
  },
  'b06l3-06.prompt': {
    en: 'Red’s Cannon attacks your Chariot over your Horse. Which moves save the Chariot? Tick all of them.',
    vi: 'Pháo Đỏ tấn công Xe của bạn qua quân Mã của bạn. Những nước nào cứu được Xe? Hãy chọn tất cả.',
  },
  'b06l3-06.a.t': { en: 'Move the Chariot along the rank', vi: 'Đưa Xe đi theo hàng ngang' },
  'b06l3-06.a': { en: 'Right: off the file, the Chariot is out of the Cannon’s reach.', vi: 'Đúng: ra khỏi cột, Xe nằm ngoài tầm của Pháo.' },
  'b06l3-06.b.t': { en: 'Put your other Horse in front of the Chariot', vi: 'Đặt quân Mã kia trước mặt Xe' },
  'b06l3-06.b': {
    en: 'Right: now there are two pieces between the Cannon and your Chariot, so it cannot capture.',
    vi: 'Đúng: giờ giữa Pháo và Xe của bạn có hai quân, nên Pháo không ăn được.',
  },
  'b06l3-06.c.t': { en: 'Defend the Chariot with your other Chariot', vi: 'Dùng Xe kia bảo vệ Xe này' },
  'b06l3-06.c': {
    en: 'No: the Cannon can still take your Chariot, and taking back wins only a Cannon.',
    vi: 'Không: Pháo vẫn ăn được Xe của bạn, và ăn lại thì bạn chỉ được một quân Pháo.',
  },
  'b06l3-07.prompt': {
    en: 'Black’s Soldier attacks your Chariot. Save it without losing anything.',
    vi: 'Tốt Đen tấn công Xe của bạn. Hãy cứu nó mà không mất gì.',
  },
  'b06l3-07.purpose': {
    en: 'After your move, Black has no way to win your Chariot.',
    vi: 'Sau nước đi của bạn, bên Đen không có cách nào ăn được Xe của bạn.',
  },
  'b06l3-07.key': { en: 'Black has no capture that wins material.', vi: 'Bên Đen không có nước ăn quân nào được lợi.' },
  'b06l3-07.error': {
    en: 'Your Horse defends the Chariot, but a Soldier for a Chariot is a terrible trade. Move the Chariot to a point nothing attacks.',
    vi: 'Mã của bạn bảo vệ Xe, nhưng mất Xe để được Tốt là đổi rất thiệt. Hãy đưa Xe tới một điểm không quân nào tấn công.',
  },
  'b06l3-07.tempt': { en: 'Black’s Horse takes back: you win a Soldier and lose your Chariot.', vi: 'Mã Đen ăn lại: bạn được một quân Tốt và mất Xe.' },
  'b06l3-07.expl': {
    en: 'A cheap attacker wins even a defended piece, so the Chariot has to get out of reach. Watch the points Black’s Horse covers.',
    vi: 'Quân tấn công rẻ vẫn ăn được cả quân được bảo vệ, nên Xe phải ra khỏi tầm. Hãy để ý các điểm Mã Đen kiểm soát.',
  },
  'b06l3-08.prompt': {
    en: 'Red has just moved a Cannon to the edge file. One of your pieces is now attacked: save it without losing anything.',
    vi: 'Bên Đỏ vừa đưa một quân Pháo sang cột biên. Một quân của bạn đang bị tấn công: hãy cứu nó mà không mất gì.',
  },
  'b06l3-08.purpose': {
    en: 'A Cannon needs exactly one screen. A second piece between it and your Chariot ends the attack.',
    vi: 'Pháo cần đúng một ngòi. Thêm một quân nữa vào giữa nó và Xe của bạn là hết bị tấn công.',
  },
  'b06l3-08.key': { en: 'Red has no capture that wins material.', vi: 'Bên Đỏ không có nước ăn quân nào được lợi.' },
  'b06l3-08.error': {
    en: 'Look along the edge file: Red’s Cannon attacks your Chariot over your own Soldier.',
    vi: 'Hãy nhìn dọc cột biên: Pháo Đỏ tấn công Xe của bạn qua quân Tốt của chính bạn.',
  },
  'b06l3-08.tempt': {
    en: 'Your Chariot is still on the Cannon’s file: the Cannon jumps over your Soldier and takes it.',
    vi: 'Xe của bạn vẫn ở trên cột của Pháo: Pháo nhảy qua quân Tốt của bạn và ăn nó.',
  },
  'b06l3-08.expl': {
    en: 'Your Chariot cannot step aside, because your Horse is in the way, so block: put your Horse, your Elephant or your Cannon between Red’s Cannon and your Chariot. With two pieces to jump, the Cannon cannot capture.',
    vi: 'Xe của bạn không bước sang bên được vì quân Mã đứng chắn, nên hãy chặn: đưa Mã, Tượng hoặc Pháo của bạn vào giữa Pháo Đỏ và Xe của bạn. Phải nhảy qua hai quân thì Pháo không ăn được.',
  },
  'b06-c01.prompt': { en: 'Tap every one of your pieces that Black can capture now.', vi: 'Chạm vào mọi quân của bạn mà bên Đen ăn được ngay bây giờ.' },
  'b06-c01.expl': {
    en: 'Black’s Chariot attacks your Cannon down the file, and Black’s Cannon attacks your Horse over your Soldier. Black’s Horse cannot reach your Chariot: your other Soldier stands on its leg point.',
    vi: 'Xe Đen tấn công Pháo của bạn theo cột, và Pháo Đen tấn công Mã của bạn qua quân Tốt của bạn. Mã Đen không với tới Xe của bạn: quân Tốt còn lại của bạn đứng ở điểm chân Mã.',
  },
  'b06-c02.prompt': { en: 'Tap every one of your pieces that Red can capture now.', vi: 'Chạm vào mọi quân của bạn mà bên Đỏ ăn được ngay bây giờ.' },
  'b06-c02.expl': {
    en: 'Red’s Chariot attacks your Horse up the edge file, and Red’s Cannon attacks your Chariot over your Soldier. Red’s Horse cannot take your Cannon: it is pinned, because your other Chariot would then attack Red’s General.',
    vi: 'Xe Đỏ tấn công Mã của bạn theo cột biên, và Pháo Đỏ tấn công Xe của bạn qua quân Tốt của bạn. Mã Đỏ không ăn được Pháo của bạn: nó bị ghim, vì khi đó Xe còn lại của bạn sẽ tấn công Tướng Đỏ.',
  },
  'b06-c03.prompt': { en: 'Tap every Black piece that can capture your Chariot.', vi: 'Chạm vào mọi quân Đen có thể ăn Xe của bạn.' },
  'b06-c03.expl': {
    en: 'One Black Horse reaches it through a free leg point, and Black’s Cannon reaches it over your Soldier. The other Horse is hobbled: Black’s own Soldier stands on its leg point.',
    vi: 'Một quân Mã Đen với tới nó qua điểm chân Mã trống, và Pháo Đen với tới nó qua quân Tốt của bạn. Quân Mã kia bị cản: quân Tốt của chính bên Đen đứng ở điểm chân Mã.',
  },
  'b06-c04.prompt': { en: 'Which of your pieces can Red capture now?', vi: 'Bên Đỏ ăn được quân nào của bạn ngay bây giờ?' },
  'b06-c04.a.t': { en: 'Your Chariot', vi: 'Xe của bạn' },
  'b06-c04.a': { en: 'Right: Red’s Cannon attacks it over Red’s Soldier.', vi: 'Đúng: Pháo Đỏ tấn công nó qua quân Tốt Đỏ.' },
  'b06-c04.b.t': { en: 'Your Horse', vi: 'Mã của bạn' },
  'b06-c04.b': {
    en: 'No: Red’s Horse cannot reach it. Red’s own Soldier stands on that Horse’s leg point.',
    vi: 'Không: Mã Đỏ không với tới nó. Quân Tốt của chính bên Đỏ đứng ở điểm chân của quân Mã đó.',
  },
  'b06-c04.c.t': { en: 'Your Soldier', vi: 'Tốt của bạn' },
  'b06-c04.c': {
    en: 'No: the Red Horse beside it is pinned. If it moved, your Cannon would check Red’s General over the Soldier in front of it, so it cannot take.',
    vi: 'Không: quân Mã Đỏ gần đó bị ghim. Nếu nó đi, Pháo của bạn sẽ chiếu Tướng Đỏ qua quân Tốt đứng trước, nên nó không ăn được.',
  },
  'b06-c05.prompt': { en: 'Tap every Red piece that can capture your Horse.', vi: 'Chạm vào mọi quân Đỏ có thể ăn Mã của bạn.' },
  'b06-c05.expl': {
    en: 'Red’s Chariot reaches it along the rank, and Red’s Cannon over Red’s Soldier. One Red Horse is hobbled by your Soldier on its leg point, and the other is pinned: if it moved, your Chariot would attack Red’s General.',
    vi: 'Xe Đỏ với tới nó theo hàng ngang, và Pháo Đỏ với tới qua quân Tốt Đỏ. Một quân Mã Đỏ bị quân Tốt của bạn cản ở điểm chân Mã, còn quân kia bị ghim: nếu nó đi, Xe của bạn sẽ tấn công Tướng Đỏ.',
  },
  'b06-c06.prompt': {
    en: 'Tap every Black piece you can capture for free (nothing can take back).',
    vi: 'Chạm vào mọi quân Đen mà bạn ăn được không mất gì (không quân nào ăn lại được).',
  },
  'b06-c06.expl': {
    en: 'Your Chariot attacks the Cannon, and the Horse that seems to defend it is pinned by your other Chariot: it cannot leave the General’s file. The Soldier your Horse attacks is defended by the Elephant.',
    vi: 'Xe của bạn tấn công quân Pháo, và quân Mã có vẻ bảo vệ nó lại bị Xe còn lại của bạn ghim: nó không rời được cột của Tướng. Quân Tốt mà Mã của bạn tấn công được Tượng bảo vệ.',
  },
  'b06-c07.prompt': {
    en: 'Tap every Red piece you can capture for free (nothing can take back).',
    vi: 'Chạm vào mọi quân Đỏ mà bạn ăn được không mất gì (không quân nào ăn lại được).',
  },
  'b06-c07.expl': {
    en: 'Your Chariot attacks the Cannon, and Red’s Horse cannot defend it: Red’s own Soldier blocks its leg point. The Soldier your Horse attacks is defended by Red’s Chariot.',
    vi: 'Xe của bạn tấn công quân Pháo, và Mã Đỏ không bảo vệ được nó: quân Tốt của chính bên Đỏ chặn điểm chân Mã. Quân Tốt mà Mã của bạn tấn công được Xe Đỏ bảo vệ.',
  },
  'b06-c08.prompt': { en: 'Win material with a capture.', vi: 'Hãy ăn một quân để được lợi.' },
  'b06-c08.purpose': {
    en: 'Your Horse is worth much less than the Chariot, so the trade wins material even though the Advisor takes back.',
    vi: 'Mã của bạn kém giá trị hơn Xe nhiều, nên cuộc đổi này vẫn được lợi dù Sĩ ăn lại.',
  },
  'b06-c08.key': { en: 'After the Advisor takes your Horse, you are still well ahead.', vi: 'Sau khi Sĩ ăn Mã của bạn, bạn vẫn hơn nhiều.' },
  'b06-c08.error': {
    en: 'A defended piece can still be won: capture it with a cheaper piece.',
    vi: 'Quân được bảo vệ vẫn có thể ăn được: hãy ăn nó bằng một quân rẻ hơn.',
  },
  'b06-c08.tempt': {
    en: 'Black’s Chariot takes back along the rank: you lose your Chariot for a Horse.',
    vi: 'Xe Đen ăn lại theo hàng ngang: bạn mất Xe để được một quân Mã.',
  },
  'b06-c08.expl': { en: 'Horse takes Chariot, Advisor takes Horse: you gave a Horse for a Chariot.', vi: 'Mã ăn Xe, Sĩ ăn Mã: bạn mất Mã mà được Xe.' },
  'b06-c09.prompt': { en: 'Which capture wins a Red piece for free?', vi: 'Nước ăn nào được một quân Đỏ mà không mất gì?' },
  'b06-c09.a.t': { en: 'Take the Horse next to the Advisor', vi: 'Ăn quân Mã cạnh Sĩ' },
  'b06-c09.a': {
    en: 'Right: only the Advisor defends that Horse, and the Advisor is pinned. If it left its file, your other Chariot would attack Red’s General.',
    vi: 'Đúng: chỉ có Sĩ bảo vệ quân Mã đó, mà Sĩ đang bị ghim. Nếu nó rời cột, Xe còn lại của bạn sẽ tấn công Tướng Đỏ.',
  },
  'b06-c09.b.t': { en: 'Take the Horse in front of the Soldier', vi: 'Ăn quân Mã trước quân Tốt' },
  'b06-c09.b': {
    en: 'No: Red’s Cannon takes back over its Soldier, and you lose your Chariot for a Horse.',
    vi: 'Không: Pháo Đỏ ăn lại qua quân Tốt, và bạn mất Xe để được một quân Mã.',
  },
  'b06-c09.c.t': { en: 'None: every Red piece is defended', vi: 'Không nước nào: quân Đỏ nào cũng được bảo vệ' },
  'b06-c09.c': {
    en: 'No: Red’s Advisor seems to defend the Horse beside it, but it is pinned to its General, so that Horse is free.',
    vi: 'Không: Sĩ Đỏ có vẻ bảo vệ quân Mã bên cạnh, nhưng nó bị ghim vào Tướng, nên quân Mã đó ăn không mất gì.',
  },
  'b06-c10.prompt': { en: 'Which Black piece can you capture for free?', vi: 'Bạn ăn được quân Đen nào mà không mất gì?' },
  'b06-c10.a.t': { en: 'None of them', vi: 'Không quân nào' },
  'b06-c10.a': {
    en: 'Right: Black’s Cannon defends the Horse over the Elephant, and your Horse cannot reach the Chariot: your Soldier blocks its leg point.',
    vi: 'Đúng: Pháo Đen bảo vệ quân Mã qua quân Tượng, còn Mã của bạn không với tới quân Xe: quân Tốt của bạn chặn điểm chân Mã.',
  },
  'b06-c10.b.t': { en: 'Black’s Horse', vi: 'Mã Đen' },
  'b06-c10.b': {
    en: 'No: Black’s Cannon takes back over its Elephant, and you lose your Chariot for a Horse.',
    vi: 'Không: Pháo Đen ăn lại qua quân Tượng, và bạn mất Xe để được một quân Mã.',
  },
  'b06-c10.c.t': { en: 'Black’s Chariot', vi: 'Xe Đen' },
  'b06-c10.c': {
    en: 'No: your Horse cannot get there. Your own Soldier stands on its leg point.',
    vi: 'Không: Mã của bạn không tới đó được. Quân Tốt của chính bạn đứng ở điểm chân Mã.',
  },
  'b06-c11.prompt': {
    en: 'Black’s Horse attacks your Chariot. Save it without losing anything.',
    vi: 'Mã Đen tấn công Xe của bạn. Hãy cứu nó mà không mất gì.',
  },
  'b06-c11.purpose': {
    en: 'Your Chariot leaves the Horse’s reach, and nothing else attacks it.',
    vi: 'Xe của bạn ra khỏi tầm của Mã, và không quân nào khác tấn công nó.',
  },
  'b06-c11.key': { en: 'Black has no capture that wins material.', vi: 'Bên Đen không có nước ăn quân nào được lợi.' },
  'b06-c11.error': {
    en: 'Your Cannon defends the Chariot, but a Horse for a Chariot still wins for Black. Move the Chariot.',
    vi: 'Pháo của bạn bảo vệ Xe, nhưng đổi Mã lấy Xe thì bên Đen vẫn lợi. Hãy đưa Xe đi.',
  },
  'b06-c11.tempt': {
    en: 'Your Chariot stays where it is: Black’s Horse takes it, and taking back with the Cannon wins only a Horse.',
    vi: 'Xe của bạn vẫn đứng yên: Mã Đen ăn nó, và Pháo ăn lại thì bạn chỉ được một quân Mã.',
  },
  'b06-c11.expl': {
    en: 'Against a cheaper attacker, defending is not enough: the Chariot moves to a point nothing attacks.',
    vi: 'Khi quân tấn công rẻ hơn, bảo vệ là chưa đủ: Xe phải tới một điểm không quân nào tấn công.',
  },
  'b06-c12.prompt': { en: 'Red’s Chariot attacks your Horse. Save it without losing anything.', vi: 'Xe Đỏ tấn công Mã của bạn. Hãy cứu nó mà không mất gì.' },
  'b06-c12.purpose': { en: 'After your move, Red cannot win your Horse.', vi: 'Sau nước đi của bạn, bên Đỏ không ăn được Mã của bạn.' },
  'b06-c12.key': { en: 'Red has no capture that wins material.', vi: 'Bên Đỏ không có nước ăn quân nào được lợi.' },
  'b06-c12.error': {
    en: 'Before you move the Horse, check its new point: Red’s Horse covers some of them.',
    vi: 'Trước khi đi Mã, hãy kiểm tra điểm mới của nó: Mã Đỏ kiểm soát một số điểm.',
  },
  'b06-c12.tempt': { en: 'Red’s Horse takes it on that point.', vi: 'Mã Đỏ ăn nó ở điểm đó.' },
  'b06-c12.expl': {
    en: 'Move the Horse to a point that neither Red’s Chariot nor Red’s Horse reaches, or defend it with your Chariot from the side, along the rank. Defending it from behind is not enough: Red’s Horse joins the attack.',
    vi: 'Hãy đưa Mã tới điểm mà cả Xe Đỏ lẫn Mã Đỏ đều không với tới, hoặc dùng Xe của bạn bảo vệ nó từ bên cạnh, theo hàng ngang. Bảo vệ từ phía sau là chưa đủ: Mã Đỏ sẽ cùng tấn công.',
  },
  'b06-c13.prompt': {
    en: 'Black’s Cannon attacks your Horse. Save it without losing anything.',
    vi: 'Pháo Đen tấn công Mã của bạn. Hãy cứu nó mà không mất gì.',
  },
  'b06-c13.purpose': { en: 'After your move, Black’s Cannon cannot take your Horse.', vi: 'Sau nước đi của bạn, Pháo Đen không ăn được Mã của bạn.' },
  'b06-c13.key': { en: 'Black has no capture that wins material.', vi: 'Bên Đen không có nước ăn quân nào được lợi.' },
  'b06-c13.error': {
    en: 'Check every point your Horse can go to: Black’s Chariot covers some of them.',
    vi: 'Hãy kiểm tra mọi điểm Mã của bạn có thể tới: Xe Đen kiểm soát một số điểm.',
  },
  'b06-c13.tempt': { en: 'Black’s Chariot takes it there.', vi: 'Xe Đen ăn nó ở đó.' },
  'b06-c13.expl': {
    en: 'The Cannon attacks along the rank over Black’s Soldier; your Horse escapes to a point no Black piece reaches.',
    vi: 'Pháo tấn công theo hàng ngang qua quân Tốt Đen; Mã của bạn thoát tới một điểm mà không quân Đen nào với tới.',
  },
  'b06-c14.prompt': {
    en: 'Red’s Soldier attacks your Cannon. Save it without losing anything.',
    vi: 'Tốt Đỏ tấn công Pháo của bạn. Hãy cứu nó mà không mất gì.',
  },
  'b06-c14.purpose': { en: 'After your move, Red cannot win your Cannon.', vi: 'Sau nước đi của bạn, bên Đỏ không ăn được Pháo của bạn.' },
  'b06-c14.key': { en: 'Red has no capture that wins material.', vi: 'Bên Đỏ không có nước ăn quân nào được lợi.' },
  'b06-c14.error': {
    en: 'Your Horse defends the Cannon, but a Soldier for a Cannon is a bad trade for you: move the Cannon.',
    vi: 'Mã của bạn bảo vệ Pháo, nhưng mất Pháo để được Tốt là đổi thiệt: hãy đưa Pháo đi.',
  },
  'b06-c14.tempt': { en: 'Red’s Horse takes back: you win a Soldier and lose your Chariot.', vi: 'Mã Đỏ ăn lại: bạn được một quân Tốt và mất Xe.' },
  'b06-c14.expl': {
    en: 'A cheap attacker wins even a defended piece, so the Cannon moves to a point nothing attacks.',
    vi: 'Quân tấn công rẻ vẫn ăn được cả quân được bảo vệ, nên Pháo phải tới một điểm không quân nào tấn công.',
  },
  'b06-c15.prompt': {
    en: 'Black’s Horse attacks your Chariot. Which moves save it? Tick all of them.',
    vi: 'Mã Đen tấn công Xe của bạn. Những nước nào cứu được nó? Hãy chọn tất cả.',
  },
  'b06-c15.a.t': { en: 'Move the Chariot one step back', vi: 'Lùi Xe một bước' },
  'b06-c15.a': { en: 'Right: one step back, the Chariot is out of the Horse’s reach.', vi: 'Đúng: lùi một bước là Xe ra khỏi tầm của Mã.' },
  'b06-c15.b.t': { en: 'Put your Soldier on the Horse’s leg point', vi: 'Đưa quân Tốt vào điểm chân Mã' },
  'b06-c15.b': { en: 'Right: with its leg point blocked, the Horse cannot take.', vi: 'Đúng: chân Mã bị chặn thì Mã không ăn được.' },
  'b06-c15.c.t': { en: 'Defend the Chariot with your other Chariot', vi: 'Dùng Xe kia bảo vệ Xe này' },
  'b06-c15.c': {
    en: 'No: the Horse takes your Chariot anyway, and taking back wins only a Horse.',
    vi: 'Không: Mã vẫn ăn Xe của bạn, và ăn lại thì bạn chỉ được một quân Mã.',
  },
  'b06-c16.prompt': {
    en: 'Red’s Cannon attacks your Chariot. Save it without losing anything.',
    vi: 'Pháo Đỏ tấn công Xe của bạn. Hãy cứu nó mà không mất gì.',
  },
  'b06-c16.purpose': { en: 'After your move, Red cannot win your Chariot.', vi: 'Sau nước đi của bạn, bên Đỏ không ăn được Xe của bạn.' },
  'b06-c16.key': { en: 'Red has no capture that wins material.', vi: 'Bên Đỏ không có nước ăn quân nào được lợi.' },
  'b06-c16.error': {
    en: 'Your Horse in front is the Cannon’s screen, so the Chariot behind it is attacked. Leave the file, but not for a point Red’s Horse reaches.',
    vi: 'Quân Mã phía trước là ngòi của Pháo, nên Xe phía sau bị tấn công. Hãy rời cột đó, nhưng đừng tới điểm mà Mã Đỏ với tới.',
  },
  'b06-c16.tempt': {
    en: 'Still on the file: the Cannon jumps over your Horse and takes the Chariot.',
    vi: 'Vẫn ở trên cột: Pháo nhảy qua quân Mã của bạn và ăn Xe.',
  },
  'b06-c16.expl': {
    en: 'Leave the Cannon’s file, or move your Horse so that the Cannon has no screen, and keep away from the points Red’s Horse covers.',
    vi: 'Hãy rời khỏi cột của Pháo, hoặc đưa quân Mã đi để Pháo không còn ngòi, và tránh các điểm Mã Đỏ kiểm soát.',
  },

  // ---------- New course: b07 "Exchanges and relative material value" (S3.2.c; lessons b07l1–b07l3 + check pool b07-check) ----------
  'b07.title': { en: 'Exchanges and relative material value', vi: 'Đổi quân và giá trị tương đối của quân cờ' },
  'b07.desc': {
    en: 'What the pieces are worth, how to count captures and recaptures, which captures to refuse, and when a trade helps you.',
    vi: 'Giá trị của các quân, cách đếm các nước ăn và ăn lại, nước ăn nào nên từ chối, và khi nào đổi quân có lợi cho bạn.',
  },
  'b07l1.title': { en: 'What pieces are worth', vi: 'Các quân đáng giá bao nhiêu' },
  'b07l2.title': { en: 'Counting an exchange', vi: 'Đếm một cuộc đổi quân' },
  'b07l3.title': { en: 'Should I trade?', vi: 'Có nên đổi quân không?' },
  'b07.r.keep': { en: 'Good: after the best replies you still have all your material.', vi: 'Tốt: sau các nước đáp hay nhất, bạn vẫn còn đủ quân.' },
  'b07.r.even': { en: 'Good: an even trade, and you lose nothing.', vi: 'Tốt: một cuộc đổi ngang, và bạn không mất gì.' },
  'b07.r.loses': { en: 'After the best replies and recaptures you are down material.', vi: 'Sau các nước đáp và ăn lại hay nhất, bạn bị thiệt quân.' },
  'b07l1-01.text': {
    en: 'This course counts material with the usual beginner values, the same ones its engine uses: Chariot 9, Cannon 4½, Horse 4, Advisor 2, Elephant 2, Soldier 1. The General has no point value: it cannot be traded, and the game is lost when it is checkmated. Add up the pieces on each side to see who is ahead.',
    vi: 'Khóa học đếm quân theo giá trị quen thuộc cho người mới, giống như máy của ứng dụng: Xe 9, Pháo 4,5, Mã 4, Sĩ 2, Tượng 2, Tốt 1. Tướng không có giá trị điểm: không thể đem đổi, và bị chiếu bí là thua. Cộng giá trị các quân mỗi bên để biết ai hơn.',
  },
  'b07l1-02.text': {
    en: 'Values are a guide, not a law. Your Soldier near Black’s palace has crossed the river: it can move sideways as well as forward, and many players count it as about 2. This app’s engine still counts every Soldier as 1, so its count may undervalue a crossed Soldier like this one. The Soldier still at home is the ordinary 1.',
    vi: 'Giá trị chỉ là hướng dẫn, không phải luật. Quân Tốt của bạn gần cung Đen đã qua sông: nó đi ngang được và đi thẳng được, nên nhiều người tính nó khoảng 2. Máy của ứng dụng vẫn tính mọi quân Tốt là 1, nên cách đếm của máy có thể đánh giá thấp một quân Tốt đã qua sông như thế. Quân Tốt còn ở nhà thì vẫn là 1 bình thường.',
  },
  'b07l1-03.text': {
    en: 'The position changes what a piece is worth. With only a few pieces left, your Cannon has almost nothing to jump over, so it attacks little; a Horse is often the stronger piece then, although 4½ is more than 4. A piece that is trapped and cannot move is also worth less than its number.',
    vi: 'Thế cờ làm thay đổi giá trị của một quân. Khi chỉ còn ít quân, Pháo của bạn hầu như không có ngòi để nhảy qua, nên nó ít tấn công được; lúc đó Mã thường mạnh hơn, dù 4,5 lớn hơn 4. Một quân bị kẹt không đi được cũng kém giá trị hơn con số của nó.',
  },
  'b07l1-04.prompt': {
    en: 'Two Black pieces are free to take. Win the more valuable one.',
    vi: 'Có hai quân Đen ăn được mà không mất gì. Hãy ăn quân giá trị hơn.',
  },
  'b07l1-04.expl': {
    en: 'The Cannon is worth 4½ and the Soldier 1, and nothing can take back on either point. Take the Cannon.',
    vi: 'Pháo đáng 4,5 còn Tốt đáng 1, và không quân nào ăn lại được ở hai điểm đó. Hãy ăn quân Pháo.',
  },
  'b07l1-05.prompt': {
    en: 'Two Red pieces are free to take. Win the more valuable one.',
    vi: 'Có hai quân Đỏ ăn được mà không mất gì. Hãy ăn quân giá trị hơn.',
  },
  'b07l1-05.expl': {
    en: 'The Horse is worth 4 and the Soldier 1, and nothing can take back. Take the Horse.',
    vi: 'Mã đáng 4 còn Tốt đáng 1, và không quân nào ăn lại được. Hãy ăn quân Mã.',
  },
  'b07l1-06.prompt': { en: 'Win the most material with a capture.', vi: 'Hãy ăn quân để được lợi nhiều nhất.' },
  'b07l1-06.purpose': {
    en: 'The Cannon (4½) has no defender, so you win it for nothing.',
    vi: 'Quân Pháo (4,5) không có quân bảo vệ, nên bạn được nó mà không mất gì.',
  },
  'b07l1-06.key': { en: 'Nothing can take back on that point.', vi: 'Không quân nào ăn lại được ở điểm đó.' },
  'b07l1-06.error': {
    en: 'Compare what you win with what you can lose: look for a free piece of the highest value.',
    vi: 'Hãy so cái được với cái có thể mất: tìm quân không được bảo vệ có giá trị cao nhất.',
  },
  'b07l1-06.tempt': {
    en: 'Black’s Elephant takes back: you win a Horse (4) and lose your Chariot (9).',
    vi: 'Tượng Đen ăn lại: bạn được Mã (4) nhưng mất Xe (9).',
  },
  'b07l1-06.expl': {
    en: 'Chariot takes the free Cannon: +4½. Taking the Horse would cost the Chariot: +4 − 9.',
    vi: 'Xe ăn quân Pháo không được bảo vệ: +4,5. Ăn quân Mã sẽ mất Xe: +4 − 9.',
  },
  'b07l1-07.prompt': {
    en: 'Only a few pieces are left: your Horse against Red’s Cannon. Which is likely to be the more useful piece here?',
    vi: 'Chỉ còn ít quân: Mã của bạn đấu với Pháo Đỏ. Ở đây quân nào nhiều khả năng hữu ích hơn?',
  },
  'b07l1-07.a.t': { en: 'Your Horse: the Cannon has little to jump over', vi: 'Mã của bạn: Pháo có ít ngòi để nhảy qua' },
  'b07l1-07.a': {
    en: 'Right: a Cannon needs screens to attack, and with few pieces left it rarely has one. The numbers are only a guide.',
    vi: 'Đúng: Pháo cần ngòi để tấn công, mà khi còn ít quân thì hiếm khi có ngòi. Các con số chỉ là hướng dẫn.',
  },
  'b07l1-07.b.t': { en: 'Red’s Cannon: 4½ is always more than 4', vi: 'Pháo Đỏ: 4,5 lúc nào cũng hơn 4' },
  'b07l1-07.b': {
    en: 'No: values change with the position. With few screens left, the Cannon is usually the weaker piece.',
    vi: 'Không: giá trị thay đổi theo thế cờ. Khi còn ít ngòi, Pháo thường là quân yếu hơn.',
  },
  'b07l1-07.c.t': { en: 'Neither: their values never change', vi: 'Không quân nào: giá trị của chúng không bao giờ thay đổi' },
  'b07l1-07.c': {
    en: 'No: the values are a starting point. Here the lack of screens makes the Cannon weaker.',
    vi: 'Không: giá trị chỉ là điểm xuất phát. Ở đây vì thiếu ngòi nên Pháo yếu hơn.',
  },
  'b07l1-08.prompt': { en: 'Win the most material with a capture.', vi: 'Hãy ăn quân để được lợi nhiều nhất.' },
  'b07l1-08.purpose': {
    en: 'The Cannon (4½) is free and worth more than the free Horse (4).',
    vi: 'Quân Pháo (4,5) không được bảo vệ và đáng giá hơn quân Mã (4) cũng không được bảo vệ.',
  },
  'b07l1-08.key': { en: 'Nothing can take back on that point.', vi: 'Không quân nào ăn lại được ở điểm đó.' },
  'b07l1-08.error': {
    en: 'Count before you capture: a free 4½ beats a free 4, and both beat a capture that costs your Chariot.',
    vi: 'Hãy đếm trước khi ăn: được 4,5 không mất gì thì hơn được 4, và cả hai đều hơn một nước ăn làm mất Xe.',
  },
  'b07l1-08.tempt': {
    en: 'Red’s General takes back: you win an Advisor (2) and lose your Chariot (9).',
    vi: 'Tướng Đỏ ăn lại: bạn được Sĩ (2) nhưng mất Xe (9).',
  },
  'b07l1-08.expl': {
    en: 'Chariot takes the free Cannon: +4½. The Horse would give +4, and the Advisor +2 − 9.',
    vi: 'Xe ăn quân Pháo không được bảo vệ: +4,5. Ăn Mã được +4, còn ăn Sĩ thì +2 − 9.',
  },
  'b07l2-01.text': {
    en: 'Count an exchange step by step. Your Chariot can take the Cannon: +4½. Then Black’s Horse takes your Chariot: −9. Total: −4½. A capture is only good if the count after every recapture is in your favour.',
    vi: 'Hãy đếm một cuộc đổi quân từng bước. Xe của bạn ăn được quân Pháo: +4,5. Rồi Mã Đen ăn Xe của bạn: −9. Tổng cộng: −4,5. Một nước ăn chỉ tốt khi sau mọi nước ăn lại, phần đếm vẫn có lợi cho bạn.',
  },
  'b07l2-02.text': {
    en: 'A cheaper attacker can still win a defended piece. Your Horse takes the Chariot: +9. Black’s Elephant takes your Horse: −4. Total: +5. Count the same way every time: what you take, minus what you lose.',
    vi: 'Quân tấn công rẻ hơn vẫn có thể ăn được quân được bảo vệ. Mã của bạn ăn Xe: +9. Tượng Đen ăn Mã của bạn: −4. Tổng cộng: +5. Lần nào cũng đếm như vậy: cái bạn ăn được trừ đi cái bạn mất.',
  },
  'b07l2-03.prompt': { en: 'Win material with a capture. Count the recapture.', vi: 'Hãy ăn quân để được lợi. Nhớ đếm nước ăn lại.' },
  'b07l2-03.expl': {
    en: 'Soldier takes Horse: +4. Black’s Chariot takes your Soldier: −1. Total: +3.',
    vi: 'Tốt ăn Mã: +4. Xe Đen ăn Tốt của bạn: −1. Tổng cộng: +3.',
  },
  'b07l2-04.prompt': { en: 'Win material with a capture. Count the recapture.', vi: 'Hãy ăn quân để được lợi. Nhớ đếm nước ăn lại.' },
  'b07l2-04.expl': {
    en: 'Soldier takes Horse: +4. Red’s Elephant takes your Soldier: −1. Total: +3.',
    vi: 'Tốt ăn Mã: +4. Tượng Đỏ ăn Tốt của bạn: −1. Tổng cộng: +3.',
  },
  'b07l2-05.prompt': { en: 'Choose a move that keeps all your material.', vi: 'Hãy chọn một nước đi giữ được đủ quân của bạn.' },
  'b07l2-05.purpose': {
    en: 'You keep all your material and do not fall for the defended Soldier.',
    vi: 'Bạn giữ đủ quân và không mắc bẫy quân Tốt được bảo vệ.',
  },
  'b07l2-05.key': { en: 'Your opponent has no way to win material back.', vi: 'Đối phương không có cách nào ăn lại quân.' },
  'b07l2-05.error': {
    en: 'Not every capture is good: count the recapture before you take.',
    vi: 'Không phải nước ăn nào cũng tốt: hãy đếm nước ăn lại trước khi ăn.',
  },
  'b07l2-05.tempt': {
    en: 'Chariot takes Soldier: +1. Black’s Horse takes your Chariot: −9. Total: −8.',
    vi: 'Xe ăn Tốt: +1. Mã Đen ăn Xe của bạn: −9. Tổng cộng: −8.',
  },
  'b07l2-06.prompt': {
    en: 'Your Chariot can take Red’s Cannon, but Red’s Horse defends it. Should you take?',
    vi: 'Xe của bạn ăn được Pháo Đỏ, nhưng Mã Đỏ bảo vệ nó. Bạn có nên ăn không?',
  },
  'b07l2-06.a.t': { en: 'No: after the Horse takes back you are 4½ down', vi: 'Không: sau khi Mã ăn lại, bạn thiệt 4,5' },
  'b07l2-06.a': { en: 'Right: +4½ for the Cannon, −9 for your Chariot. Total: −4½.', vi: 'Đúng: +4,5 vì ăn Pháo, −9 vì mất Xe. Tổng cộng: −4,5.' },
  'b07l2-06.b.t': { en: 'Yes: every capture wins something', vi: 'Có: nước ăn nào cũng được lợi' },
  'b07l2-06.b': { en: 'No: count the recapture too. You take 4½ and lose 9.', vi: 'Không: hãy đếm cả nước ăn lại. Bạn được 4,5 và mất 9.' },
  'b07l2-06.c.t': { en: 'Yes: you capture first, so you come out ahead', vi: 'Có: bạn ăn trước, nên bạn được lợi' },
  'b07l2-06.c': {
    en: 'No: who captures first does not matter, the total does: +4½ − 9 = −4½.',
    vi: 'Không: ai ăn trước không quan trọng, quan trọng là tổng: +4,5 − 9 = −4,5.',
  },
  'b07l2-07.prompt': { en: 'Win material with a capture.', vi: 'Hãy ăn quân để được lợi.' },
  'b07l2-07.purpose': {
    en: 'Your Cannon is worth half a Chariot: even after the Horse takes back you are 4½ up.',
    vi: 'Pháo của bạn chỉ đáng nửa quân Xe: dù Mã ăn lại, bạn vẫn hơn 4,5.',
  },
  'b07l2-07.key': { en: 'Black’s Horse takes your Cannon, and nothing more is lost.', vi: 'Mã Đen ăn Pháo của bạn, và bạn không mất thêm gì.' },
  'b07l2-07.error': {
    en: 'Use the cheaper piece to capture a defended piece, and count: +9 − 4½.',
    vi: 'Hãy dùng quân rẻ hơn để ăn quân được bảo vệ, và đếm: +9 − 4,5.',
  },
  'b07l2-07.tempt': { en: 'Black’s Elephant takes back: +4 for the Horse, −9 for your Chariot.', vi: 'Tượng Đen ăn lại: +4 vì ăn Mã, −9 vì mất Xe.' },
  'b07l2-07.expl': {
    en: 'Cannon takes Chariot over your Soldier: +9. Horse takes Cannon: −4½. Total: +4½.',
    vi: 'Pháo nhảy qua Tốt của bạn ăn Xe: +9. Mã ăn Pháo: −4,5. Tổng cộng: +4,5.',
  },
  'b07l3-01.text': {
    en: 'When you are ahead, trades help you. You have two Chariots against a Chariot and a Horse. If you take Black’s Chariot, the Horse takes back: an even trade, Chariot for Chariot. Then your Chariot faces only a Horse, and your extra material is much easier to use. When you are behind, avoid trades for the same reason.',
    vi: 'Khi bạn đang hơn quân, đổi quân có lợi cho bạn. Bạn có hai Xe đấu một Xe và một Mã. Nếu bạn ăn Xe Đen, Mã ăn lại: một cuộc đổi ngang, Xe đổi Xe. Khi đó Xe của bạn chỉ còn phải đấu với một quân Mã, và phần hơn của bạn dễ phát huy hơn nhiều. Khi bạn đang thua quân, hãy tránh đổi vì cùng lý do đó.',
  },
  'b07l3-02.text': {
    en: 'An equal trade can matter a lot. Black’s Horse attacks your Chariot and your Cannon at once. Take it with your Horse: Black’s Chariot takes back, Horse for Horse, but the piece that attacked two of yours is gone, and you lose nothing.',
    vi: 'Một cuộc đổi ngang có thể rất quan trọng. Mã Đen tấn công cùng lúc Xe và Pháo của bạn. Hãy dùng Mã của bạn ăn nó: Xe Đen ăn lại, Mã đổi Mã, nhưng quân đang tấn công hai quân của bạn đã biến mất, và bạn không mất gì.',
  },
  'b07l3-03.prompt': {
    en: 'You are ahead: two Chariots against a Chariot and a Horse. Black’s Chariot attacks yours. What do you do?',
    vi: 'Bạn đang hơn: hai Xe đấu một Xe và một Mã. Xe Đen tấn công Xe của bạn. Bạn làm gì?',
  },
  'b07l3-03.a.t': { en: 'Trade the Chariots', vi: 'Đổi Xe' },
  'b07l3-03.a': {
    en: 'Right: after the Horse takes back you still have a Chariot against a Horse, and with fewer pieces your extra material is easier to use.',
    vi: 'Đúng: sau khi Mã ăn lại, bạn vẫn còn Xe đấu Mã, và khi ít quân hơn thì phần hơn của bạn dễ phát huy hơn.',
  },
  'b07l3-03.b.t': { en: 'Retreat: trading or not makes no difference', vi: 'Lùi lại: đổi hay không cũng chẳng khác gì' },
  'b07l3-03.b': {
    en: 'No: retreating keeps your material, but the trade helps you. When you are ahead, every trade makes your extra piece count more.',
    vi: 'Không: lùi lại thì giữ được quân, nhưng đổi quân có lợi cho bạn hơn. Khi đang hơn, mỗi lần đổi quân làm quân hơn của bạn có giá trị hơn.',
  },
  'b07l3-03.c.t': { en: 'Keep both Chariots: a Chariot is worth 9 whatever is left', vi: 'Giữ cả hai Xe: Xe lúc nào cũng đáng 9, dù còn lại những gì' },
  'b07l3-03.c': {
    en: 'No: values depend on the position. With fewer pieces left, your extra Chariot decides the game more easily.',
    vi: 'Không: giá trị phụ thuộc vào thế cờ. Khi còn ít quân, Xe hơn của bạn dễ quyết định ván cờ hơn.',
  },
  'b07l3-04.prompt': {
    en: 'Red’s Horse attacks your Chariot and your Cannon at once. What do you play?',
    vi: 'Mã Đỏ tấn công cùng lúc Xe và Pháo của bạn. Bạn đi nước nào?',
  },
  'b07l3-04.a.t': { en: 'Take the Horse with your Horse', vi: 'Dùng Mã của bạn ăn quân Mã đó' },
  'b07l3-04.a': {
    en: 'Right: Red’s Chariot takes back, Horse for Horse, and the piece that attacked two of yours is gone.',
    vi: 'Đúng: Xe Đỏ ăn lại, Mã đổi Mã, và quân đang tấn công hai quân của bạn đã biến mất.',
  },
  'b07l3-04.b.t': { en: 'Save the Chariot', vi: 'Cứu quân Xe' },
  'b07l3-04.b': {
    en: 'No: the Horse then takes another of your pieces. The equal trade was the way to save everything.',
    vi: 'Không: khi đó Mã sẽ ăn một quân khác của bạn. Đổi ngang mới là cách cứu được tất cả.',
  },
  'b07l3-04.c.t': { en: 'Save the Cannon', vi: 'Cứu quân Pháo' },
  'b07l3-04.c': {
    en: 'No: the Horse then takes your Chariot. The equal trade was the way to save everything.',
    vi: 'Không: khi đó Mã sẽ ăn Xe của bạn. Đổi ngang mới là cách cứu được tất cả.',
  },
  'b07l3-05.prompt': {
    en: 'Black’s Horse attacks your Chariot and your Cannon. Keep all your material.',
    vi: 'Mã Đen tấn công Xe và Pháo của bạn. Hãy giữ đủ quân.',
  },
  'b07l3-05.purpose': {
    en: 'Your move answers the double attack, and you lose nothing.',
    vi: 'Nước đi của bạn hóa giải được đòn tấn công kép, và bạn không mất gì.',
  },
  'b07l3-05.key': { en: 'Your opponent has no way to win material back.', vi: 'Đối phương không có cách nào ăn lại quân.' },
  'b07l3-05.error': {
    en: 'Saving one piece leaves the other to the Horse. Trade the Horse off: an equal trade that removes the attacker.',
    vi: 'Cứu một quân thì quân kia bị Mã ăn. Hãy đổi quân Mã đó: một cuộc đổi ngang loại bỏ quân tấn công.',
  },
  'b07l3-05.tempt': { en: 'Your Chariot is safe, but the Horse takes your Cannon.', vi: 'Xe của bạn an toàn, nhưng Mã ăn Pháo của bạn.' },
  'b07l3-06.prompt': {
    en: 'You are well ahead in material. Red’s Chariot faces yours, and both are defended. What do you do?',
    vi: 'Bạn đang hơn nhiều quân. Xe Đỏ đối mặt Xe của bạn, và cả hai đều được bảo vệ. Bạn làm gì?',
  },
  'b07l3-06.a.t': { en: 'Trade the Chariots', vi: 'Đổi Xe' },
  'b07l3-06.a': {
    en: 'Right: the trade is even, and it leaves Red very little to fight your extra pieces with.',
    vi: 'Đúng: cuộc đổi là ngang, và nó khiến bên Đỏ còn rất ít quân để chống lại các quân hơn của bạn.',
  },
  'b07l3-06.b.t': { en: 'It makes no difference whether you trade', vi: 'Đổi hay không cũng chẳng khác gì' },
  'b07l3-06.b': {
    en: 'No: when you are ahead, an even trade helps you, because your extra pieces count for more.',
    vi: 'Không: khi bạn đang hơn, một cuộc đổi ngang có lợi cho bạn, vì các quân hơn của bạn có giá trị hơn.',
  },
  'b07l3-06.c.t': { en: 'Never trade: your Chariot is worth more than Red’s', vi: 'Không bao giờ đổi: Xe của bạn đáng giá hơn Xe Đỏ' },
  'b07l3-06.c': {
    en: 'No: both Chariots count 9. What matters is that after the trade your extra pieces face almost nothing.',
    vi: 'Không: cả hai Xe đều tính 9. Điều quan trọng là sau khi đổi, các quân hơn của bạn gần như không còn gặp sự chống cự nào.',
  },
  'b07l3-07.prompt': { en: 'Choose a move that keeps all your material.', vi: 'Hãy chọn một nước đi giữ được đủ quân của bạn.' },
  'b07l3-07.purpose': {
    en: 'After your move both Horses are safe: one guards the other.',
    vi: 'Sau nước đi của bạn, cả hai quân Mã đều an toàn: quân này bảo vệ quân kia.',
  },
  'b07l3-07.key': { en: 'Your opponent has no way to win material back.', vi: 'Đối phương không có cách nào ăn lại quân.' },
  'b07l3-07.error': {
    en: 'Red’s Chariot looks along the file at both your Horses. Before taking anything, make sure neither can be lost.',
    vi: 'Xe Đỏ nhìn dọc cột vào cả hai quân Mã của bạn. Trước khi ăn quân nào, hãy chắc rằng không quân nào bị mất.',
  },
  'b07l3-07.tempt': {
    en: 'You win a Soldier, but the file opens: Red’s Chariot takes your other Horse. +1 − 4.',
    vi: 'Bạn được một quân Tốt, nhưng cột bị mở: Xe Đỏ ăn quân Mã còn lại của bạn. +1 − 4.',
  },
  'b07l3-08.prompt': {
    en: 'Red has just moved a Horse to the edge. Your Cannon can take the Soldier on Red’s third file, and nothing can take back at once. Should you take it?',
    vi: 'Bên Đỏ vừa đưa một quân Mã ra biên. Pháo của bạn ăn được quân Tốt ở cột 3 của bên Đỏ, và chưa quân nào ăn lại được ngay. Bạn có nên ăn không?',
  },
  'b07l3-08.a.t': { en: 'No: two moves later Red wins the Cannon back', vi: 'Không: hai nước sau bên Đỏ ăn lại được Pháo' },
  'b07l3-08.a': {
    en: 'Right: Red’s Cannon takes your Horse, and when your Chariot takes back, Red’s Horse can take your Cannon, because the Cannon no longer blocks its leg point. You win a Soldier (+1), lose a Horse (−4), win a Cannon (+4½) and lose your Cannon (−4½): 3 points down.',
    vi: 'Đúng: Pháo Đỏ ăn Mã của bạn, và khi Xe của bạn ăn lại, Mã Đỏ ăn được Pháo của bạn, vì quân Pháo Đỏ không còn chặn chân Mã nữa. Bạn được Tốt (+1), mất Mã (−4), được Pháo (+4,5) rồi mất Pháo (−4,5): thiệt 3 điểm.',
  },
  'b07l3-08.b.t': { en: 'Yes: nothing can take back, so the Soldier is free', vi: 'Có: không quân nào ăn lại được, nên quân Tốt là của không' },
  'b07l3-08.b': {
    en: 'No: look two moves ahead. Red’s Cannon takes your Horse first, and then Red’s Horse can take your Cannon.',
    vi: 'Không: hãy nhìn trước hai nước. Pháo Đỏ ăn Mã của bạn trước, rồi Mã Đỏ ăn được Pháo của bạn.',
  },
  'b07l3-08.c.t': { en: 'Yes: Red’s Horse cannot reach it, because its leg point is blocked', vi: 'Có: Mã Đỏ không với tới được, vì chân Mã bị chặn' },
  'b07l3-08.c': {
    en: 'No: the leg point is blocked by Red’s own Cannon, and that Cannon moves away with a capture. Then the Horse takes back.',
    vi: 'Không: chân Mã bị chính Pháo Đỏ chặn, và quân Pháo đó sẽ đi ăn quân. Khi đó Mã ăn lại.',
  },
  'b07-c01.prompt': { en: 'Win the most material with a capture.', vi: 'Hãy ăn quân để được lợi nhiều nhất.' },
  'b07-c01.purpose': { en: 'The Horse (4) is free.', vi: 'Quân Mã (4) không được bảo vệ.' },
  'b07-c01.key': { en: 'Nothing can take back on that point.', vi: 'Không quân nào ăn lại được ở điểm đó.' },
  'b07-c01.error': { en: 'Count before you capture: look for the free piece.', vi: 'Hãy đếm trước khi ăn: tìm quân không được bảo vệ.' },
  'b07-c01.tempt': { en: 'Black’s Advisor takes back: +4½ for the Cannon, −9 for your Chariot.', vi: 'Sĩ Đen ăn lại: +4,5 vì ăn Pháo, −9 vì mất Xe.' },
  'b07-c01.expl': {
    en: 'Chariot takes the free Horse: +4. The Cannon is defended: +4½ − 9.',
    vi: 'Xe ăn quân Mã không được bảo vệ: +4. Quân Pháo được bảo vệ: +4,5 − 9.',
  },
  'b07-c02.prompt': { en: 'Win the most material with a capture.', vi: 'Hãy ăn quân để được lợi nhiều nhất.' },
  'b07-c02.purpose': { en: 'The Cannon (4½) is free and worth more than the Soldier.', vi: 'Quân Pháo (4,5) không được bảo vệ và đáng giá hơn quân Tốt.' },
  'b07-c02.key': { en: 'Nothing can take back on that point.', vi: 'Không quân nào ăn lại được ở điểm đó.' },
  'b07-c02.error': { en: 'Both pieces are free: take the one worth more.', vi: 'Cả hai quân đều không được bảo vệ: hãy ăn quân đáng giá hơn.' },
  'b07-c02.tempt': {
    en: 'That wins only a Soldier (1); the Cannon (4½) was free too.',
    vi: 'Nước đó chỉ được một quân Tốt (1); quân Pháo (4,5) cũng không được bảo vệ.',
  },
  'b07-c02.expl': {
    en: 'Horse takes the free Cannon: +4½, rather than the Soldier: +1.',
    vi: 'Mã ăn quân Pháo không được bảo vệ: +4,5, thay vì quân Tốt: +1.',
  },
  'b07-c03.prompt': { en: 'Which statement about piece values is true?', vi: 'Câu nào về giá trị quân cờ là đúng?' },
  'b07-c03.a.t': {
    en: 'They are a guide: a piece that cannot move, or a Cannon with little to jump over, is worth less',
    vi: 'Chúng chỉ là hướng dẫn: quân không đi được, hoặc Pháo có ít ngòi, thì kém giá trị hơn',
  },
  'b07-c03.a': {
    en: 'Right: the numbers are a starting point, and the position can change them.',
    vi: 'Đúng: các con số là điểm xuất phát, và thế cờ có thể làm chúng thay đổi.',
  },
  'b07-c03.b.t': { en: 'A Cannon is always worth more than a Horse', vi: 'Pháo lúc nào cũng đáng giá hơn Mã' },
  'b07-c03.b': { en: 'No: with few screens left, a Horse is often the stronger piece.', vi: 'Không: khi còn ít ngòi, Mã thường là quân mạnh hơn.' },
  'b07-c03.c.t': { en: 'A piece’s value never depends on the position', vi: 'Giá trị của một quân không bao giờ phụ thuộc vào thế cờ' },
  'b07-c03.c': {
    en: 'No: a trapped piece or a Cannon without screens is worth less than its number.',
    vi: 'Không: quân bị kẹt hoặc Pháo không có ngòi thì kém giá trị hơn con số của nó.',
  },
  'b07-c04.prompt': {
    en: 'This app’s engine counts your Soldier near Black’s palace as 1 point. What should you keep in mind?',
    vi: 'Máy của ứng dụng tính quân Tốt gần cung Đen của bạn là 1 điểm. Bạn nên lưu ý điều gì?',
  },
  'b07-c04.a.t': {
    en: 'Across the river it also moves sideways; many players count it as about 2',
    vi: 'Qua sông nó còn đi ngang được; nhiều người tính nó khoảng 2',
  },
  'b07-c04.a': {
    en: 'Right: the engine keeps every Soldier at 1, so its count may undervalue a crossed Soldier.',
    vi: 'Đúng: máy giữ mọi quân Tốt ở mức 1, nên cách đếm của máy có thể đánh giá thấp một quân Tốt đã qua sông.',
  },
  'b07-c04.b.t': { en: 'Nothing: a Soldier is worth exactly 1 everywhere', vi: 'Không có gì: ở đâu quân Tốt cũng đáng đúng 1' },
  'b07-c04.b': {
    en: 'No: a crossed Soldier can move sideways and is often worth more; the engine’s 1 is a simplification.',
    vi: 'Không: Tốt đã qua sông đi ngang được và thường đáng giá hơn; con số 1 của máy chỉ là cách đơn giản hóa.',
  },
  'b07-c04.c.t': { en: 'It is now worth as much as a Chariot', vi: 'Bây giờ nó đáng giá bằng một quân Xe' },
  'b07-c04.c': {
    en: 'No: it is stronger than a Soldier at home, but nowhere near a Chariot.',
    vi: 'Không: nó mạnh hơn quân Tốt còn ở nhà, nhưng còn kém xa quân Xe.',
  },
  'b07-c05.prompt': { en: 'Win the most material with a capture.', vi: 'Hãy ăn quân để được lợi nhiều nhất.' },
  'b07-c05.purpose': { en: 'The Cannon (4½) is free and worth more than the Soldier.', vi: 'Quân Pháo (4,5) không được bảo vệ và đáng giá hơn quân Tốt.' },
  'b07-c05.key': { en: 'Nothing can take back on that point.', vi: 'Không quân nào ăn lại được ở điểm đó.' },
  'b07-c05.error': { en: 'Both pieces are free: take the one worth more.', vi: 'Cả hai quân đều không được bảo vệ: hãy ăn quân đáng giá hơn.' },
  'b07-c05.tempt': {
    en: 'That wins only a Soldier (1); the Cannon (4½) was free too.',
    vi: 'Nước đó chỉ được một quân Tốt (1); quân Pháo (4,5) cũng không được bảo vệ.',
  },
  'b07-c05.expl': {
    en: 'Chariot takes the free Cannon: +4½, rather than the Soldier: +1.',
    vi: 'Xe ăn quân Pháo không được bảo vệ: +4,5, thay vì quân Tốt: +1.',
  },
  'b07-c06.prompt': { en: 'Win material with a capture. Count the recapture.', vi: 'Hãy ăn quân để được lợi. Nhớ đếm nước ăn lại.' },
  'b07-c06.purpose': {
    en: 'Your Soldier is worth far less than the Horse, so the trade wins material.',
    vi: 'Quân Tốt của bạn kém giá trị hơn quân Mã nhiều, nên cuộc đổi này được lợi.',
  },
  'b07-c06.key': { en: 'Black’s Chariot takes your Soldier, and nothing more is lost.', vi: 'Xe Đen ăn Tốt của bạn, và bạn không mất thêm gì.' },
  'b07-c06.error': { en: 'A defended piece can still be won with a cheaper piece.', vi: 'Quân được bảo vệ vẫn có thể ăn được bằng một quân rẻ hơn.' },
  'b07-c06.tempt': { en: 'That wins nothing: the Horse is still there.', vi: 'Nước đó không được gì: quân Mã vẫn còn đó.' },
  'b07-c06.expl': { en: 'Soldier takes Horse: +4. Chariot takes Soldier: −1. Total: +3.', vi: 'Tốt ăn Mã: +4. Xe ăn Tốt: −1. Tổng cộng: +3.' },
  'b07-c07.prompt': { en: 'Win material with a capture. Count the recapture.', vi: 'Hãy ăn quân để được lợi. Nhớ đếm nước ăn lại.' },
  'b07-c07.purpose': {
    en: 'Your Cannon is worth half a Chariot: even after the Horse takes back you are 4½ up.',
    vi: 'Pháo của bạn chỉ đáng nửa quân Xe: dù Mã ăn lại, bạn vẫn hơn 4,5.',
  },
  'b07-c07.key': { en: 'Red’s Horse takes your Cannon, and nothing more is lost.', vi: 'Mã Đỏ ăn Pháo của bạn, và bạn không mất thêm gì.' },
  'b07-c07.error': {
    en: 'A defended piece can still be won with a cheaper piece. Count: +9 − 4½.',
    vi: 'Quân được bảo vệ vẫn có thể ăn được bằng một quân rẻ hơn. Đếm: +9 − 4,5.',
  },
  'b07-c07.tempt': { en: 'That wins nothing: Red’s Chariot is still there to take.', vi: 'Nước đó không được gì: Xe Đỏ vẫn đứng đó chờ bị ăn.' },
  'b07-c07.expl': {
    en: 'Cannon takes Chariot over Red’s Soldier: +9. Horse takes Cannon: −4½. Total: +4½.',
    vi: 'Pháo nhảy qua Tốt Đỏ ăn Xe: +9. Mã ăn Pháo: −4,5. Tổng cộng: +4,5.',
  },
  'b07-c08.prompt': { en: 'Choose a move that keeps all your material.', vi: 'Hãy chọn một nước đi giữ được đủ quân của bạn.' },
  'b07-c08.purpose': { en: 'You keep all your material and do not fall for the tempting capture.', vi: 'Bạn giữ đủ quân và không mắc bẫy nước ăn hấp dẫn.' },
  'b07-c08.key': { en: 'Your opponent has no way to win material back.', vi: 'Đối phương không có cách nào ăn lại quân.' },
  'b07-c08.error': {
    en: 'Not every capture is good: count the recapture before you take.',
    vi: 'Không phải nước ăn nào cũng tốt: hãy đếm nước ăn lại trước khi ăn.',
  },
  'b07-c08.tempt': {
    en: 'Chariot takes Horse: +4. Black’s Elephant takes your Chariot: −9. Total: −5.',
    vi: 'Xe ăn Mã: +4. Tượng Đen ăn Xe của bạn: −9. Tổng cộng: −5.',
  },
  'b07-c09.prompt': { en: 'Choose a move that keeps all your material.', vi: 'Hãy chọn một nước đi giữ được đủ quân của bạn.' },
  'b07-c09.purpose': { en: 'You keep all your material and do not fall for the tempting capture.', vi: 'Bạn giữ đủ quân và không mắc bẫy nước ăn hấp dẫn.' },
  'b07-c09.key': { en: 'Your opponent has no way to win material back.', vi: 'Đối phương không có cách nào ăn lại quân.' },
  'b07-c09.error': {
    en: 'Look at what your capture uncovers: a piece that moves can open a line for the opponent.',
    vi: 'Hãy xem nước ăn của bạn để lộ ra điều gì: quân đi khỏi chỗ có thể mở đường cho đối phương.',
  },
  'b07-c09.tempt': {
    en: 'You win a Soldier, but the file opens: Red’s Chariot takes your other Horse. +1 − 4.',
    vi: 'Bạn được một quân Tốt, nhưng cột bị mở: Xe Đỏ ăn quân Mã còn lại của bạn. +1 − 4.',
  },
  'b07-c14.prompt': { en: 'Choose a move that keeps all your material.', vi: 'Hãy chọn một nước đi giữ được đủ quân của bạn.' },
  'b07-c14.purpose': { en: 'You keep all your material and do not fall for the tempting capture.', vi: 'Bạn giữ đủ quân và không mắc bẫy nước ăn hấp dẫn.' },
  'b07-c14.key': { en: 'Your opponent has no way to win material back.', vi: 'Đối phương không có cách nào ăn lại quân.' },
  'b07-c14.error': {
    en: 'Not every capture is good: the Soldier is defended by a Cannon over a screen.',
    vi: 'Không phải nước ăn nào cũng tốt: quân Tốt được Pháo bảo vệ qua một ngòi.',
  },
  'b07-c14.tempt': {
    en: 'Chariot takes Soldier: +1. Red’s Cannon takes your Chariot over its Horse: −9. Total: −8.',
    vi: 'Xe ăn Tốt: +1. Pháo Đỏ nhảy qua quân Mã ăn Xe của bạn: −9. Tổng cộng: −8.',
  },
  'b07-c16.prompt': { en: 'Choose a move that keeps all your material.', vi: 'Hãy chọn một nước đi giữ được đủ quân của bạn.' },
  'b07-c16.purpose': { en: 'You keep all your material and do not fall for the tempting capture.', vi: 'Bạn giữ đủ quân và không mắc bẫy nước ăn hấp dẫn.' },
  'b07-c16.key': { en: 'Your opponent has no way to win material back.', vi: 'Đối phương không có cách nào ăn lại quân.' },
  'b07-c16.error': {
    en: 'Look at what your capture uncovers: a piece that moves can open a line for the opponent.',
    vi: 'Hãy xem nước ăn của bạn để lộ ra điều gì: quân đi khỏi chỗ có thể mở đường cho đối phương.',
  },
  'b07-c16.tempt': {
    en: 'You win a Soldier, but the file opens: Black’s Chariot takes your other Horse. +1 − 4.',
    vi: 'Bạn được một quân Tốt, nhưng cột bị mở: Xe Đen ăn quân Mã còn lại của bạn. +1 − 4.',
  },
  'b07-c10.prompt': {
    en: 'Your Chariot takes Black’s Cannon, and Black’s Horse takes back. What is the count?',
    vi: 'Xe của bạn ăn Pháo Đen, và Mã Đen ăn lại. Kết quả đếm là bao nhiêu?',
  },
  'b07-c10.a.t': { en: 'You are 4½ down', vi: 'Bạn thiệt 4,5' },
  'b07-c10.a': { en: 'Right: +4½ for the Cannon, −9 for the Chariot.', vi: 'Đúng: +4,5 vì ăn Pháo, −9 vì mất Xe.' },
  'b07-c10.b.t': { en: 'You are 4½ up: you captured first', vi: 'Bạn hơn 4,5: bạn ăn trước' },
  'b07-c10.b': { en: 'No: count the recapture too. +4½ − 9 = −4½.', vi: 'Không: hãy đếm cả nước ăn lại. +4,5 − 9 = −4,5.' },
  'b07-c10.c.t': { en: 'It is even: one piece each', vi: 'Ngang nhau: mỗi bên mất một quân' },
  'b07-c10.c': {
    en: 'No: count values, not pieces. A Chariot (9) for a Cannon (4½) loses 4½.',
    vi: 'Không: hãy đếm giá trị, không đếm số quân. Mất Xe (9) để được Pháo (4,5) là thiệt 4,5.',
  },
  'b07-c11.prompt': {
    en: 'You are a Horse ahead. Black’s Chariot attacks yours, and both are defended. What do you do?',
    vi: 'Bạn đang hơn một quân Mã. Xe Đen tấn công Xe của bạn, và cả hai đều được bảo vệ. Bạn làm gì?',
  },
  'b07-c11.a.t': { en: 'Trade the Chariots', vi: 'Đổi Xe' },
  'b07-c11.a': {
    en: 'Right: after the Advisor takes back, your extra Horse faces no Chariot, and it counts for much more.',
    vi: 'Đúng: sau khi Sĩ ăn lại, quân Mã hơn của bạn không còn phải đối đầu với Xe, và nó có giá trị hơn nhiều.',
  },
  'b07-c11.b.t': { en: 'Avoid the trade: equal trades never matter', vi: 'Tránh đổi: đổi ngang chẳng bao giờ quan trọng' },
  'b07-c11.b': {
    en: 'No: when you are ahead, an even trade helps you by leaving your opponent less to fight with.',
    vi: 'Không: khi bạn đang hơn, một cuộc đổi ngang có lợi vì đối phương còn ít quân để chống cự.',
  },
  'b07-c11.c.t': { en: 'Avoid the trade: your Chariot is worth 9 whatever happens', vi: 'Tránh đổi: Xe của bạn đáng 9 dù chuyện gì xảy ra' },
  'b07-c11.c': {
    en: 'No: values depend on the position. Without Chariots, your extra Horse decides the game more easily.',
    vi: 'Không: giá trị phụ thuộc vào thế cờ. Khi không còn Xe, quân Mã hơn của bạn dễ quyết định ván cờ hơn.',
  },
  'b07-c12.prompt': {
    en: 'You are a Horse behind. Red’s Chariot attacks yours, and both are defended. What do you do?',
    vi: 'Bạn đang thua một quân Mã. Xe Đỏ tấn công Xe của bạn, và cả hai đều được bảo vệ. Bạn làm gì?',
  },
  'b07-c12.a.t': { en: 'Move your Chariot away and keep it', vi: 'Đưa Xe đi chỗ khác và giữ nó lại' },
  'b07-c12.a': {
    en: 'Right: when you are behind, avoid trades; each one makes Red’s extra Horse count for more.',
    vi: 'Đúng: khi đang thua quân, hãy tránh đổi; mỗi lần đổi làm quân Mã hơn của bên Đỏ có giá trị hơn.',
  },
  'b07-c12.b.t': { en: 'Trade Chariots: equal trades never matter', vi: 'Đổi Xe: đổi ngang chẳng bao giờ quan trọng' },
  'b07-c12.b': {
    en: 'No: the trade is even, but it leaves you with nothing against Red’s extra Horse.',
    vi: 'Không: cuộc đổi là ngang, nhưng nó khiến bạn không còn gì để chống lại quân Mã hơn của bên Đỏ.',
  },
  'b07-c12.c.t': { en: 'Trade: a Chariot is a Chariot, so nothing changes', vi: 'Đổi: Xe nào cũng là Xe, nên chẳng có gì thay đổi' },
  'b07-c12.c': {
    en: 'No: values depend on what is left. After the trade, Red’s extra Horse decides the game more easily.',
    vi: 'Không: giá trị phụ thuộc vào những quân còn lại. Sau khi đổi, quân Mã hơn của bên Đỏ dễ quyết định ván cờ hơn.',
  },
  'b07-c13.prompt': {
    en: 'Black’s Chariot attacks your Horse and your Cannon. Keep all your material.',
    vi: 'Xe Đen tấn công Mã và Pháo của bạn. Hãy giữ đủ quân.',
  },
  'b07-c13.purpose': {
    en: 'Your move answers the double attack, and you lose nothing.',
    vi: 'Nước đi của bạn hóa giải được đòn tấn công kép, và bạn không mất gì.',
  },
  'b07-c13.key': { en: 'Your opponent has no way to win material back.', vi: 'Đối phương không có cách nào ăn lại quân.' },
  'b07-c13.error': {
    en: 'Saving one piece and leaving the other loses material. An equal trade of Chariots removes the attacker.',
    vi: 'Cứu một quân mà bỏ quân kia là thiệt quân. Đổi Xe ngang nhau sẽ loại bỏ quân tấn công.',
  },
  'b07-c13.tempt': { en: 'Black’s Chariot still attacks two pieces and wins one of them.', vi: 'Xe Đen vẫn tấn công hai quân và ăn được một trong số đó.' },
  'b07-c15.prompt': {
    en: 'You are a Horse ahead. Red’s Chariot faces yours, and both are defended. What do you do?',
    vi: 'Bạn đang hơn một quân Mã. Xe Đỏ đối mặt Xe của bạn, và cả hai đều được bảo vệ. Bạn làm gì?',
  },
  'b07-c15.a.t': { en: 'Trade the Chariots', vi: 'Đổi Xe' },
  'b07-c15.a': {
    en: 'Right: after the Horse takes back, your extra Horse counts for much more with the Chariots gone.',
    vi: 'Đúng: sau khi Mã ăn lại, quân Mã hơn của bạn có giá trị hơn nhiều khi không còn Xe.',
  },
  'b07-c15.b.t': { en: 'It makes no difference whether you trade', vi: 'Đổi hay không cũng chẳng khác gì' },
  'b07-c15.b': { en: 'No: when you are ahead, an even trade helps you.', vi: 'Không: khi bạn đang hơn, một cuộc đổi ngang có lợi cho bạn.' },
  'b07-c15.c.t': { en: 'Never trade: a Chariot is always worth 9', vi: 'Không bao giờ đổi: Xe lúc nào cũng đáng 9' },
  'b07-c15.c': {
    en: 'No: both Chariots count 9, so the trade is even, and with fewer pieces your extra Horse matters more.',
    vi: 'Không: cả hai Xe đều tính 9, nên cuộc đổi là ngang, và khi ít quân hơn thì quân Mã hơn của bạn quan trọng hơn.',
  },

  // ---------- New course: b08 "The pre-move safety routine" (S3.3.a; lessons b08l1–b08l3, task b08-g1 + check pool b08-check) ----------
  'b08.title': { en: 'The pre-move safety routine', vi: 'Thói quen kiểm tra an toàn trước mỗi nước đi' },
  'b08.desc': {
    en: 'Three questions before every move: what the last move threatens, your own checks, captures and threats, and what your opponent can do after your move. Then a safe move that also improves a piece.',
    vi: 'Ba câu hỏi trước mỗi nước đi: nước vừa rồi đe dọa gì, các nước chiếu, ăn quân và đe dọa của bạn, và đối phương làm được gì sau nước của bạn. Rồi chọn một nước an toàn mà còn cải thiện một quân.',
  },
  'b08l1.title': { en: 'What did that move threaten?', vi: 'Nước vừa rồi đe dọa gì?' },
  'b08l2.title': { en: 'Blunder check', vi: 'Kiểm tra nước hớ' },
  'b08l3.title': { en: 'Safe and useful in a quiet position', vi: 'An toàn và có ích khi thế cờ yên tĩnh' },
  'b08.r.improves': { en: 'Good: the move is safe and brings a piece into play.', vi: 'Tốt: nước đi an toàn và đưa thêm một quân vào cuộc.' },
  'b08.r.keep': { en: 'Good: after the best replies you still have all your material.', vi: 'Tốt: sau các nước đáp hay nhất, bạn vẫn còn đủ quân.' },
  'b08.r.loses': { en: 'After the best replies and recaptures you are down material.', vi: 'Sau các nước đáp và ăn lại hay nhất, bạn bị thiệt quân.' },
  'b08.r.later': { en: 'Nothing is lost at once, but a few moves later you are down material.', vi: 'Chưa mất gì ngay, nhưng vài nước sau bạn bị thiệt quân.' },
  'b08.r.nothing': { en: 'Safe, but it does not bring a new piece into play.', vi: 'An toàn, nhưng không đưa thêm quân nào vào cuộc.' },
  'b08l1-01.text': {
    en: 'Before every move, ask three questions. 1. What does my opponent’s last move threaten? 2. What are my checks, captures and threats? 3. After my move, can my opponent check me, capture something undefended or win material? Your own plan comes after these questions, not instead of them.',
    vi: 'Trước mỗi nước đi, hãy tự hỏi ba câu. 1. Nước vừa rồi của đối phương đe dọa gì? 2. Tôi có nước chiếu, nước ăn quân hay nước đe dọa nào? 3. Sau nước của tôi, đối phương có chiếu được không, có ăn được quân không được bảo vệ hay được lợi quân không? Kế hoạch của bạn đến sau ba câu hỏi này, không thay thế chúng.',
  },
  'b08l1-02.text': {
    en: 'Your opponent’s moves are not random. Black’s Horse has just jumped to the highlighted point, and now it attacks your Chariot and your Horse at once. After every opponent move, look at what the moved piece attacks.',
    vi: 'Nước đi của đối phương không phải ngẫu nhiên. Mã Đen vừa nhảy tới điểm được tô sáng, và giờ nó tấn công cùng lúc Xe và Mã của bạn. Sau mỗi nước của đối phương, hãy xem quân vừa đi tấn công những gì.',
  },
  'b08l1-03.prompt': {
    en: 'Red’s Chariot has just crossed the river. Tap every one of your pieces that Red can capture now.',
    vi: 'Xe Đỏ vừa qua sông. Chạm vào mọi quân của bạn mà bên Đỏ ăn được ngay bây giờ.',
  },
  'b08l1-03.expl': {
    en: 'Along the rank the Chariot reaches your Horse and your Soldier, and up the file your Advisor. Your General defends the Advisor, but it is still attacked.',
    vi: 'Theo hàng ngang, Xe với tới Mã và Tốt của bạn, còn theo cột thì tới Sĩ. Tướng bảo vệ quân Sĩ, nhưng Sĩ vẫn bị tấn công.',
  },
  'b08l1-04.prompt': {
    en: 'Black’s Horse has just jumped forward. Tap every one of your pieces that Black can capture now.',
    vi: 'Mã Đen vừa nhảy lên. Chạm vào mọi quân của bạn mà bên Đen ăn được ngay bây giờ.',
  },
  'b08l1-04.expl': {
    en: 'Through its free leg points the Horse reaches your Chariot, your Elephant and your Cannon.',
    vi: 'Qua các điểm chân Mã trống, quân Mã với tới Xe, Tượng và Pháo của bạn.',
  },
  'b08l1-05.prompt': { en: 'Black’s Horse has just jumped forward. What does that move threaten?', vi: 'Mã Đen vừa nhảy lên. Nước đó đe dọa gì?' },
  'b08l1-05.a.t': { en: 'To take your Chariot, which nothing defends', vi: 'Ăn Xe của bạn, quân không được bảo vệ' },
  'b08l1-05.a': {
    en: 'Right: the Horse attacks your Chariot and nothing of yours can take back. Deal with that first.',
    vi: 'Đúng: Mã tấn công Xe của bạn và không quân nào ăn lại được. Hãy xử lý việc đó trước.',
  },
  'b08l1-05.b.t': { en: 'Nothing: Black is just moving pieces around', vi: 'Không gì cả: bên Đen chỉ đi quân lung tung' },
  'b08l1-05.b': {
    en: 'No: look at what the Horse attacks now, your undefended Chariot.',
    vi: 'Không: hãy xem quân Mã đang tấn công gì, đó là Xe không được bảo vệ của bạn.',
  },
  'b08l1-05.c.t': { en: 'Nothing that matters: carry on with your own plan', vi: 'Không có gì đáng kể: cứ theo kế hoạch của mình' },
  'b08l1-05.c': { en: 'No: if you ignore it, Black takes your Chariot for nothing.', vi: 'Không: nếu bạn bỏ qua, bên Đen ăn không Xe của bạn.' },
  'b08l1-06.prompt': { en: 'Red’s Horse has just crossed the river. What does that move threaten?', vi: 'Mã Đỏ vừa qua sông. Nước đó đe dọa gì?' },
  'b08l1-06.a.t': { en: 'A check that also attacks your Chariot', vi: 'Một nước chiếu đồng thời tấn công Xe của bạn' },
  'b08l1-06.a': {
    en: 'Right: next move the Horse can check your General and attack your Chariot at the same time, and you cannot answer both.',
    vi: 'Đúng: nước sau Mã có thể chiếu Tướng và đồng thời tấn công Xe, và bạn không thể đối phó cả hai.',
  },
  'b08l1-06.b.t': { en: 'Nothing: none of your pieces is attacked now', vi: 'Không gì cả: hiện không quân nào của bạn bị tấn công' },
  'b08l1-06.b': {
    en: 'No: look at checks too, not only captures. The Horse threatens a check that also attacks your Chariot.',
    vi: 'Không: hãy xét cả các nước chiếu, không chỉ nước ăn quân. Mã đe dọa một nước chiếu đồng thời tấn công Xe của bạn.',
  },
  'b08l1-06.c.t': { en: 'Nothing: it was just a random move', vi: 'Không gì cả: đó chỉ là một nước ngẫu nhiên' },
  'b08l1-06.c': {
    en: 'No: the Horse is getting ready to check your General and win your Chariot.',
    vi: 'Không: quân Mã đang chuẩn bị chiếu Tướng và ăn Xe của bạn.',
  },
  'b08l1-07.prompt': { en: 'Black’s Chariot has just moved. What does that move threaten?', vi: 'Xe Đen vừa đi. Nước đó đe dọa gì?' },
  'b08l1-07.a.t': { en: 'Nothing: everything it attacks is defended', vi: 'Không gì cả: mọi quân nó tấn công đều được bảo vệ' },
  'b08l1-07.a': {
    en: 'Right: your Horse and your Cannon are both defended. If the Chariot took either, it would be taken back and Black would lose material.',
    vi: 'Đúng: Mã và Pháo của bạn đều được bảo vệ. Nếu Xe ăn một trong hai quân, nó sẽ bị ăn lại và bên Đen thiệt quân.',
  },
  'b08l1-07.b.t': { en: 'To win your Horse', vi: 'Ăn quân Mã của bạn' },
  'b08l1-07.b': {
    en: 'No: your Chariot defends the Horse. Taking it would cost Black the Chariot.',
    vi: 'Không: Xe của bạn bảo vệ quân Mã. Ăn nó thì bên Đen mất Xe.',
  },
  'b08l1-07.c.t': { en: 'To win your Cannon', vi: 'Ăn quân Pháo của bạn' },
  'b08l1-07.c': {
    en: 'No: your Horse defends the Cannon. Taking it would cost Black the Chariot.',
    vi: 'Không: Mã của bạn bảo vệ quân Pháo. Ăn nó thì bên Đen mất Xe.',
  },
  'b08l2-01.text': {
    en: 'Check the checks. If your Chariot went to the highlighted point on its file, Black’s Horse would jump to the other highlighted point: check, and an attack on the Chariot at the same time. A move can be unsafe even when nothing can capture the moved piece at once.',
    vi: 'Hãy xét cả các nước chiếu. Nếu Xe của bạn đi tới điểm được tô sáng trên cột của nó, Mã Đen sẽ nhảy tới điểm tô sáng kia: chiếu Tướng, đồng thời tấn công Xe. Một nước đi có thể không an toàn ngay cả khi chưa quân nào ăn được quân vừa đi.',
  },
  'b08l2-02.text': {
    en: 'Question 3 is about all your pieces, not only the one that moves. Your Horse defends your Cannon from Black’s Chariot. If the Horse moves away, the Cannon is left undefended and Black takes it.',
    vi: 'Câu hỏi 3 nói về mọi quân của bạn, không chỉ quân vừa đi. Mã của bạn đang bảo vệ Pháo trước Xe Đen. Nếu Mã đi chỗ khác, Pháo không còn được bảo vệ và bên Đen ăn nó.',
  },
  'b08l2-03.prompt': { en: 'Your Chariot wants to move. Which move is safe?', vi: 'Xe của bạn muốn đi. Nước nào an toàn?' },
  'b08l2-03.a': { en: 'Right: no Black piece can win the Chariot there.', vi: 'Đúng: ở đó không quân Đen nào ăn được Xe.' },
  'b08l2-03.b': { en: 'No: Black’s Elephant takes the Chariot for nothing.', vi: 'Không: Tượng Đen ăn không quân Xe.' },
  'b08l2-03.c': {
    en: 'No: Black’s Horse checks your General and attacks the Chariot at the same time, and you lose it.',
    vi: 'Không: Mã Đen chiếu Tướng đồng thời tấn công Xe, và bạn mất Xe.',
  },
  'b08l2-04.prompt': { en: 'Your Cannon wants to move. Which move is safe?', vi: 'Pháo của bạn muốn đi. Nước nào an toàn?' },
  'b08l2-04.a': { en: 'Right: no Red piece can win the Cannon there.', vi: 'Đúng: ở đó không quân Đỏ nào ăn được Pháo.' },
  'b08l2-04.b': { en: 'No: Red’s Horse takes the Cannon.', vi: 'Không: Mã Đỏ ăn quân Pháo.' },
  'b08l2-04.c': {
    en: 'No: Red’s Horse checks your General and attacks the Cannon at the same time, and you lose it.',
    vi: 'Không: Mã Đỏ chiếu Tướng đồng thời tấn công Pháo, và bạn mất Pháo.',
  },
  'b08l2-05.prompt': { en: 'Your Cannon wants to move. Tick every safe move.', vi: 'Pháo của bạn muốn đi. Hãy chọn mọi nước an toàn.' },
  'b08l2-05.a': { en: 'Right: the Cannon is safe there.', vi: 'Đúng: Pháo an toàn ở đó.' },
  'b08l2-05.b': { en: 'Right: the Cannon is safe there too.', vi: 'Đúng: Pháo cũng an toàn ở đó.' },
  'b08l2-05.c': { en: 'No: Black’s Advisor takes the Cannon.', vi: 'Không: Sĩ Đen ăn quân Pháo.' },
  'b08l2-06.prompt': { en: 'Your Horse wants to move. Which move is safe?', vi: 'Mã của bạn muốn đi. Nước nào an toàn?' },
  'b08l2-06.a': { en: 'Right: no Red piece can win the Horse there.', vi: 'Đúng: ở đó không quân Đỏ nào ăn được Mã.' },
  'b08l2-06.b': { en: 'No: Red’s Horse takes it.', vi: 'Không: Mã Đỏ ăn nó.' },
  'b08l2-06.c': { en: 'No: Red’s Horse takes it, and gives check as well.', vi: 'Không: Mã Đỏ ăn nó, lại còn chiếu Tướng.' },
  'b08l2-07.prompt': { en: 'Make a safe move: use question 3 before you choose.', vi: 'Hãy đi một nước an toàn: dùng câu hỏi 3 trước khi chọn.' },
  'b08l2-07.purpose': {
    en: 'Your move passes question 3: after it, your opponent has no check or capture that wins material.',
    vi: 'Nước đi của bạn vượt qua câu hỏi 3: sau đó đối phương không có nước chiếu hay nước ăn quân nào được lợi.',
  },
  'b08l2-07.key': { en: 'Your opponent has no way to win material.', vi: 'Đối phương không có cách nào ăn được quân.' },
  'b08l2-07.error': {
    en: 'Before you move, ask: after my move, can my opponent check me or capture something?',
    vi: 'Trước khi đi, hãy hỏi: sau nước của tôi, đối phương có chiếu được hay ăn được quân nào không?',
  },
  'b08l2-07.tempt': { en: 'Black’s Cannon takes your Horse and gives check at the same time.', vi: 'Pháo Đen ăn Mã của bạn và đồng thời chiếu Tướng.' },
  'b08l3-01.text': {
    en: 'Safe is not the same as doing nothing. When there is no tactic, choose a move that is safe and also improves a piece. Your Horse is still at home: the dots show where it can go.',
    vi: 'An toàn không có nghĩa là không làm gì. Khi không có đòn chiến thuật, hãy chọn nước vừa an toàn vừa cải thiện một quân. Mã của bạn vẫn còn ở nhà: các chấm cho thấy nó có thể đi đâu.',
  },
  'b08l3-02.text': {
    en: 'Look for a piece that has not joined the game yet. Your Chariot in the corner has not moved: a safe move that brings it out improves your position.',
    vi: 'Hãy tìm quân chưa tham gia ván cờ. Xe của bạn ở góc chưa đi nước nào: một nước an toàn đưa nó ra sẽ cải thiện thế cờ của bạn.',
  },
  'b08l3-03.prompt': { en: 'Find a safe move that brings a piece into play.', vi: 'Hãy tìm một nước an toàn đưa thêm một quân vào cuộc.' },
  'b08l3-03.purpose': {
    en: 'Your move is safe, and a piece that had not moved comes into play.',
    vi: 'Nước đi của bạn an toàn, và một quân chưa đi giờ đã vào cuộc.',
  },
  'b08l3-03.key': { en: 'Your opponent has no way to win material.', vi: 'Đối phương không có cách nào ăn được quân.' },
  'b08l3-03.error': {
    en: 'First make sure the move is safe (question 3), then prefer one that brings a new piece into play.',
    vi: 'Trước hết hãy chắc nước đi an toàn (câu hỏi 3), rồi chọn nước đưa thêm một quân vào cuộc.',
  },
  'b08l3-04.prompt': { en: 'Find a safe move that brings a piece into play.', vi: 'Hãy tìm một nước an toàn đưa thêm một quân vào cuộc.' },
  'b08l3-04.purpose': {
    en: 'Your move is safe, and a piece that had not moved comes into play.',
    vi: 'Nước đi của bạn an toàn, và một quân chưa đi giờ đã vào cuộc.',
  },
  'b08l3-04.key': { en: 'Your opponent has no way to win material.', vi: 'Đối phương không có cách nào ăn được quân.' },
  'b08l3-04.error': {
    en: 'First make sure the move is safe (question 3), then prefer one that brings a new piece into play.',
    vi: 'Trước hết hãy chắc nước đi an toàn (câu hỏi 3), rồi chọn nước đưa thêm một quân vào cuộc.',
  },
  'b08l3-06.prompt': { en: 'Find a safe move that brings a piece into play.', vi: 'Hãy tìm một nước an toàn đưa thêm một quân vào cuộc.' },
  'b08l3-06.purpose': {
    en: 'Your move is safe, and a piece that had not moved comes into play.',
    vi: 'Nước đi của bạn an toàn, và một quân chưa đi giờ đã vào cuộc.',
  },
  'b08l3-06.key': { en: 'Your opponent has no way to win material.', vi: 'Đối phương không có cách nào ăn được quân.' },
  'b08l3-06.error': {
    en: 'First make sure the move is safe (question 3), then prefer one that brings a new piece into play.',
    vi: 'Trước hết hãy chắc nước đi an toàn (câu hỏi 3), rồi chọn nước đưa thêm một quân vào cuộc.',
  },
  'b08l3-07.prompt': { en: 'Find a safe move that brings a piece into play.', vi: 'Hãy tìm một nước an toàn đưa thêm một quân vào cuộc.' },
  'b08l3-07.purpose': {
    en: 'Your move is safe, and a piece that had not moved comes into play.',
    vi: 'Nước đi của bạn an toàn, và một quân chưa đi giờ đã vào cuộc.',
  },
  'b08l3-07.key': { en: 'Your opponent has no way to win material.', vi: 'Đối phương không có cách nào ăn được quân.' },
  'b08l3-07.error': {
    en: 'First make sure the move is safe (question 3), then prefer one that brings a new piece into play.',
    vi: 'Trước hết hãy chắc nước đi an toàn (câu hỏi 3), rồi chọn nước đưa thêm một quân vào cuộc.',
  },
  'b08l3-03.tempt': { en: 'Black’s Cannon jumps over your Cannon and takes the Chariot.', vi: 'Pháo Đen nhảy qua Pháo của bạn và ăn Xe.' },
  'b08l3-04.tempt': { en: 'Red’s Cannon checks along the centre file and then takes your Cannon.', vi: 'Pháo Đỏ chiếu theo cột giữa rồi ăn Pháo của bạn.' },
  'b08l3-06.tempt': { en: 'Black’s Cannon takes your Horse with check.', vi: 'Pháo Đen ăn Mã của bạn và chiếu Tướng.' },
  'b08l3-07.tempt': { en: 'Red’s Soldier takes the Cannon.', vi: 'Tốt Đỏ ăn quân Pháo.' },
  'b08l3-05.prompt': { en: 'Which move is safe and useful?', vi: 'Nước nào vừa an toàn vừa có ích?' },
  'b08l3-05.a': { en: 'Right: the Horse comes into play, and you lose nothing.', vi: 'Đúng: Mã vào cuộc, và bạn không mất gì.' },
  'b08l3-05.b': {
    en: 'No: it is safe, but it improves nothing. A safe move should also be useful.',
    vi: 'Không: nước đó an toàn nhưng chẳng cải thiện gì. Nước an toàn cũng nên có ích.',
  },
  'b08l3-05.c': { en: 'No: Black’s Soldier takes the Cannon there.', vi: 'Không: Tốt Đen ăn quân Pháo ở đó.' },
  'b08-g1.p': {
    en: 'Play 11 moves as Black against a training partner. Before each move use the routine: what does the last move threaten, what are my checks, captures and threats, and what can my opponent do after my move? Keep your material.',
    vi: 'Hãy đi 11 nước với bên Đen trước một đối thủ luyện tập. Trước mỗi nước, hãy dùng thói quen: nước vừa rồi đe dọa gì, tôi có nước chiếu, ăn quân hay đe dọa nào, và đối phương làm được gì sau nước của tôi? Hãy giữ quân.',
  },
  'b08-c03.prompt': {
    en: 'Black’s Chariot has just moved. Tap every one of your pieces that Black can capture now.',
    vi: 'Xe Đen vừa đi. Chạm vào mọi quân của bạn mà bên Đen ăn được ngay bây giờ.',
  },
  'b08-c03.expl': {
    en: 'Up the file the Chariot reaches your Horse, and along the rank your Cannon.',
    vi: 'Theo cột, Xe với tới Mã của bạn, còn theo hàng ngang thì tới Pháo.',
  },
  'b08-c04.prompt': {
    en: 'Red’s Horse has just crossed the river. Tap every one of your pieces that Red can capture now.',
    vi: 'Mã Đỏ vừa qua sông. Chạm vào mọi quân của bạn mà bên Đỏ ăn được ngay bây giờ.',
  },
  'b08-c04.expl': {
    en: 'Through free leg points the Horse reaches your Cannon, your Advisor and your Chariot.',
    vi: 'Qua các điểm chân Mã trống, quân Mã với tới Pháo, Sĩ và Xe của bạn.',
  },
  'b08-c05.prompt': { en: 'Black’s Cannon has just moved. What does that move threaten?', vi: 'Pháo Đen vừa đi. Nước đó đe dọa gì?' },
  'b08-c05.a.t': { en: 'To take your Chariot by jumping over your Soldier', vi: 'Nhảy qua Tốt của bạn để ăn Xe' },
  'b08-c05.a': {
    en: 'Right: your Soldier is the Cannon’s screen, and nothing defends your Chariot.',
    vi: 'Đúng: Tốt của bạn là ngòi cho Pháo, và không quân nào bảo vệ Xe của bạn.',
  },
  'b08-c05.b.t': { en: 'Nothing: Black is just moving pieces around', vi: 'Không gì cả: bên Đen chỉ đi quân lung tung' },
  'b08-c05.b': {
    en: 'No: look at what the Cannon attacks now, your Chariot behind the Soldier.',
    vi: 'Không: hãy xem Pháo đang tấn công gì, đó là Xe sau quân Tốt.',
  },
  'b08-c05.c.t': { en: 'Nothing that matters: carry on with your own plan', vi: 'Không có gì đáng kể: cứ theo kế hoạch của mình' },
  'b08-c05.c': { en: 'No: if you ignore it, Black takes your Chariot.', vi: 'Không: nếu bạn bỏ qua, bên Đen ăn Xe của bạn.' },
  'b08-c06.prompt': { en: 'Red’s Horse has just crossed the river. What does that move threaten?', vi: 'Mã Đỏ vừa qua sông. Nước đó đe dọa gì?' },
  'b08-c06.a.t': { en: 'A check that also attacks your Chariot', vi: 'Một nước chiếu đồng thời tấn công Xe của bạn' },
  'b08-c06.a': {
    en: 'Right: next move the Horse can check your General and attack your Chariot at the same time.',
    vi: 'Đúng: nước sau Mã có thể chiếu Tướng và đồng thời tấn công Xe của bạn.',
  },
  'b08-c06.b.t': { en: 'Nothing: none of your pieces is attacked now', vi: 'Không gì cả: hiện không quân nào của bạn bị tấn công' },
  'b08-c06.b': { en: 'No: look at checks too, not only captures.', vi: 'Không: hãy xét cả các nước chiếu, không chỉ nước ăn quân.' },
  'b08-c06.c.t': { en: 'Nothing: it was just a random move', vi: 'Không gì cả: đó chỉ là một nước ngẫu nhiên' },
  'b08-c06.c': {
    en: 'No: the Horse is getting ready to check your General and win your Chariot.',
    vi: 'Không: quân Mã đang chuẩn bị chiếu Tướng và ăn Xe của bạn.',
  },
  'b08-c07.prompt': { en: 'Black’s Chariot has just moved. What does that move threaten?', vi: 'Xe Đen vừa đi. Nước đó đe dọa gì?' },
  'b08-c07.a.t': { en: 'Nothing: everything it attacks is defended', vi: 'Không gì cả: mọi quân nó tấn công đều được bảo vệ' },
  'b08-c07.a': {
    en: 'Right: your Horse and your Cannon are both defended, so taking either would cost Black the Chariot.',
    vi: 'Đúng: Mã và Pháo của bạn đều được bảo vệ, nên ăn quân nào thì bên Đen cũng mất Xe.',
  },
  'b08-c07.b.t': { en: 'To win your Horse', vi: 'Ăn quân Mã của bạn' },
  'b08-c07.b': { en: 'No: your Chariot defends the Horse.', vi: 'Không: Xe của bạn bảo vệ quân Mã.' },
  'b08-c07.c.t': { en: 'To win your Cannon', vi: 'Ăn quân Pháo của bạn' },
  'b08-c07.c': { en: 'No: your other Horse defends the Cannon.', vi: 'Không: quân Mã kia của bạn bảo vệ quân Pháo.' },
  'b08-c08.prompt': { en: 'Your Chariot wants to move. Which move is safe?', vi: 'Xe của bạn muốn đi. Nước nào an toàn?' },
  'b08-c08.a': { en: 'Right: you lose nothing.', vi: 'Đúng: bạn không mất gì.' },
  'b08-c08.b': { en: 'No: Black’s Chariot takes it.', vi: 'Không: Xe Đen ăn nó.' },
  'b08-c08.c': {
    en: 'No: Black’s Cannon checks along your back rank and then takes your Elephant.',
    vi: 'Không: Pháo Đen chiếu theo hàng cuối của bạn rồi ăn Tượng.',
  },
  'b08-c09.prompt': { en: 'Your Cannon wants to move. Which move is safe?', vi: 'Pháo của bạn muốn đi. Nước nào an toàn?' },
  'b08-c09.a': { en: 'Right: you lose nothing.', vi: 'Đúng: bạn không mất gì.' },
  'b08-c09.b': { en: 'No: Red’s Chariot takes it.', vi: 'Không: Xe Đỏ ăn nó.' },
  'b08-c09.c': {
    en: 'No: Red’s Cannon checks, and after your answer Red wins material.',
    vi: 'Không: Pháo Đỏ chiếu Tướng, và sau khi bạn đỡ, bên Đỏ được lợi quân.',
  },
  'b08-c10.prompt': { en: 'Your Horse wants to move. Tick every safe move.', vi: 'Mã của bạn muốn đi. Hãy chọn mọi nước an toàn.' },
  'b08-c10.a': { en: 'Right: the Horse is safe there.', vi: 'Đúng: Mã an toàn ở đó.' },
  'b08-c10.b': { en: 'Right: the Horse is safe there too.', vi: 'Đúng: Mã cũng an toàn ở đó.' },
  'b08-c10.c': { en: 'No: Black’s Advisor takes it.', vi: 'Không: Sĩ Đen ăn nó.' },
  'b08-c10.d': { en: 'No: Black’s Cannon checks, and then Black’s Horse takes yours.', vi: 'Không: Pháo Đen chiếu Tướng, rồi Mã Đen ăn Mã của bạn.' },
  'b08-c11.prompt': { en: 'Make a safe move.', vi: 'Hãy đi một nước an toàn.' },
  'b08-c11.purpose': {
    en: 'After your move your opponent has no check or capture that wins material.',
    vi: 'Sau nước đi của bạn, đối phương không có nước chiếu hay nước ăn quân nào được lợi.',
  },
  'b08-c11.key': { en: 'Your opponent has no way to win material.', vi: 'Đối phương không có cách nào ăn được quân.' },
  'b08-c11.error': {
    en: 'Before you move, ask: after my move, can my opponent check me or capture something?',
    vi: 'Trước khi đi, hãy hỏi: sau nước của tôi, đối phương có chiếu được hay ăn được quân nào không?',
  },
  'b08-c11.tempt': { en: 'Red’s Cannon takes your Horse with check.', vi: 'Pháo Đỏ ăn Mã của bạn và chiếu Tướng.' },
  'b08-c12.prompt': { en: 'Make a safe move.', vi: 'Hãy đi một nước an toàn.' },
  'b08-c12.purpose': {
    en: 'After your move your opponent has no check or capture that wins material.',
    vi: 'Sau nước đi của bạn, đối phương không có nước chiếu hay nước ăn quân nào được lợi.',
  },
  'b08-c12.key': { en: 'Your opponent has no way to win material.', vi: 'Đối phương không có cách nào ăn được quân.' },
  'b08-c12.error': {
    en: 'Before you move, ask: after my move, can my opponent check me or capture something?',
    vi: 'Trước khi đi, hãy hỏi: sau nước của tôi, đối phương có chiếu được hay ăn được quân nào không?',
  },
  'b08-c12.tempt': { en: 'Black’s Chariot takes it.', vi: 'Xe Đen ăn nó.' },
  'b08-c13.prompt': { en: 'Make a safe move that brings a piece into play.', vi: 'Hãy đi một nước an toàn đưa thêm một quân vào cuộc.' },
  'b08-c13.purpose': {
    en: 'Your move is safe, and a piece that had not moved comes into play.',
    vi: 'Nước đi của bạn an toàn, và một quân chưa đi giờ đã vào cuộc.',
  },
  'b08-c13.key': { en: 'Your opponent has no way to win material.', vi: 'Đối phương không có cách nào ăn được quân.' },
  'b08-c13.error': {
    en: 'First make sure the move is safe, then prefer one that brings a new piece into play.',
    vi: 'Trước hết hãy chắc nước đi an toàn, rồi chọn nước đưa thêm một quân vào cuộc.',
  },
  'b08-c13.tempt': { en: 'Black’s Cannon takes your Horse.', vi: 'Pháo Đen ăn Mã của bạn.' },
  'b08-c14.prompt': { en: 'Make a safe move that brings a piece into play.', vi: 'Hãy đi một nước an toàn đưa thêm một quân vào cuộc.' },
  'b08-c14.purpose': {
    en: 'Your move is safe, and a piece that had not moved comes into play.',
    vi: 'Nước đi của bạn an toàn, và một quân chưa đi giờ đã vào cuộc.',
  },
  'b08-c14.key': { en: 'Your opponent has no way to win material.', vi: 'Đối phương không có cách nào ăn được quân.' },
  'b08-c14.error': {
    en: 'First make sure the move is safe, then prefer one that brings a new piece into play.',
    vi: 'Trước hết hãy chắc nước đi an toàn, rồi chọn nước đưa thêm một quân vào cuộc.',
  },
  'b08-c14.tempt': { en: 'Red’s Horse takes the Cannon.', vi: 'Mã Đỏ ăn quân Pháo.' },
  'b08-c16.prompt': { en: 'Make a safe move that brings a piece into play.', vi: 'Hãy đi một nước an toàn đưa thêm một quân vào cuộc.' },
  'b08-c16.purpose': {
    en: 'Your move is safe, and a piece that had not moved comes into play.',
    vi: 'Nước đi của bạn an toàn, và một quân chưa đi giờ đã vào cuộc.',
  },
  'b08-c16.key': { en: 'Your opponent has no way to win material.', vi: 'Đối phương không có cách nào ăn được quân.' },
  'b08-c16.error': {
    en: 'First make sure the move is safe, then prefer one that brings a new piece into play.',
    vi: 'Trước hết hãy chắc nước đi an toàn, rồi chọn nước đưa thêm một quân vào cuộc.',
  },
  'b08-c16.tempt': { en: 'Red’s Elephant takes the Cannon.', vi: 'Tượng Đỏ ăn quân Pháo.' },
  'b08-c15.prompt': { en: 'Which move is safe and useful?', vi: 'Nước nào vừa an toàn vừa có ích?' },
  'b08-c15.a': { en: 'Right: the Chariot comes into play, and you lose nothing.', vi: 'Đúng: Xe vào cuộc, và bạn không mất gì.' },
  'b08-c15.b': { en: 'No: it is safe, but it improves nothing.', vi: 'Không: nước đó an toàn nhưng chẳng cải thiện gì.' },
  'b08-c15.c': { en: 'No: Red’s Soldier takes the Cannon.', vi: 'Không: Tốt Đỏ ăn quân Pháo.' },

  // ---------- New course: b09 "Opening development principles" (pilot lesson b09l3 + task b09-g1, S2.14) ----------
  'b09.title': { en: 'Opening development principles', vi: 'Nguyên tắc ra quân trong khai cuộc' },
  'b09.desc': {
    en: 'Bring your pieces into play safely and meet the central Cannon.',
    vi: 'Đưa quân ra an toàn và đối phó với Pháo đầu.',
  },
  'b09l3.title': { en: 'Meeting the central Cannon', vi: 'Đối phó Pháo đầu' },
  'b09l3.e1': {
    en: 'Red opened with the central Cannon (C2=5). It uses Red’s own central Soldier as its screen and aims at your central Soldier. Answer with a move that develops a piece AND guards that Soldier: a Horse toward the centre, H8+7 or H2+3, does both.',
    vi: 'Đỏ khai cuộc bằng Pháo đầu (P2-5). Pháo lấy Tốt đầu của chính Đỏ làm ngòi và nhắm vào Tốt đầu của bạn. Hãy đáp bằng một nước vừa ra quân VỪA bảo vệ con Tốt đó: nhảy Mã vào giữa, M8.7 hoặc M2.3, làm được cả hai việc.',
  },
  'b09l3.e2': {
    en: 'Contrast: here Black answered R9+1. Bringing out a Chariot is useful, but nothing guards the central Soldier any more: Red takes it with C5+4 for free, and the Cannon now stands right in front of your palace. A developing move must also answer the threat.',
    vi: 'So sánh: ở đây Đen đáp X9.1. Ra Xe là có ích, nhưng không còn quân nào bảo vệ Tốt đầu: Đỏ ăn không con Tốt bằng P5.4, và Pháo đứng ngay trước cung của bạn. Nước ra quân cũng phải hóa giải được mối đe dọa.',
  },
  'b09l3.c3.p': {
    en: 'Red’s central Cannon aims at your central Soldier. Tick every move that guards the Soldier and also develops a new piece.',
    vi: 'Pháo đầu của Đỏ nhắm vào Tốt đầu của bạn. Hãy chọn mọi nước vừa bảo vệ con Tốt vừa đưa thêm một quân mới ra trận.',
  },
  'b09l3.c3.a': {
    en: 'Yes: H8+7 guards the central Soldier and brings a Horse toward the centre.',
    vi: 'Đúng: M8.7 bảo vệ Tốt đầu và đưa một con Mã vào giữa.',
  },
  'b09l3.c3.b': {
    en: 'Yes: H2+3 does the same job from the other side. There is more than one good answer: an opening is a set of purposes, not one memorised move.',
    vi: 'Đúng: M2.3 làm cùng việc đó từ phía bên kia. Có nhiều hơn một cách đáp tốt: khai cuộc là các mục đích, không phải một nước học thuộc lòng.',
  },
  'b09l3.c3.c': {
    en: 'No: stepping the General up guards nothing and loosens your palace. The Soldier still falls to C5+4.',
    vi: 'Sai: đưa Tướng lên không bảo vệ được gì mà còn làm cung yếu đi. Con Tốt vẫn bị P5.4 ăn.',
  },
  'b09l3.c3.d': {
    en: 'No: “Chariots out early” is a good rule, but this move ignores the threat. C5+4 still takes the Soldier.',
    vi: 'Sai: “ra Xe sớm” là một quy tắc tốt, nhưng nước này bỏ qua mối đe dọa. P5.4 vẫn ăn được con Tốt.',
  },
  'b09l3.c4.p': {
    en: 'This time the other Red Cannon came to the centre. Tick every move that guards your central Soldier and also develops a new piece.',
    vi: 'Lần này Pháo còn lại của Đỏ vào giữa. Hãy chọn mọi nước vừa bảo vệ Tốt đầu của bạn vừa đưa thêm một quân mới ra trận.',
  },
  'b09l3.c4.a': {
    en: 'Yes: H2+3 guards the central Soldier and develops a Horse toward the centre.',
    vi: 'Đúng: M2.3 bảo vệ Tốt đầu và đưa một con Mã vào giữa.',
  },
  'b09l3.c4.b': {
    en: 'Yes: H8+7 works just as well. Which Cannon Red used does not change the idea.',
    vi: 'Đúng: M8.7 cũng tốt như vậy. Đỏ dùng Pháo nào thì ý tưởng vẫn không đổi.',
  },
  'b09l3.c4.c': {
    en: 'No: A4+5 develops nothing and does not guard the Soldier. C5+4 still takes it.',
    vi: 'Sai: S4.5 không ra thêm quân nào và không bảo vệ con Tốt. P5.4 vẫn ăn được.',
  },
  'b09l3.c4.d': {
    en: 'No: copying Red’s central Cannon (C8=5) is a real opening, but it does not guard the Soldier. Do not play a move only because it is a known pattern: check what it does here.',
    vi: 'Sai: bắt chước Pháo đầu của Đỏ (P8-5) là một khai cuộc có thật, nhưng nó không bảo vệ con Tốt. Đừng đi một nước chỉ vì nó quen thuộc: hãy xem nó làm được gì ở đây.',
  },
  'b09l3.d6.p': {
    en: 'Red’s central Cannon attacks your central Soldier, and you have already played C8=6. Guard the Soldier with a move that also develops a piece.',
    vi: 'Pháo đầu của Đỏ đang dọa Tốt đầu của bạn, và bạn đã đi P8-6. Hãy bảo vệ con Tốt bằng một nước đồng thời ra quân.',
  },
  'b09l3.d6.hint': {
    en: 'Check each Horse’s leg: a Horse cannot jump past a piece standing right beside it in the direction it moves.',
    vi: 'Hãy xem chân của từng con Mã: Mã không nhảy được khi có quân đứng sát bên cạnh theo hướng nó đi (cản chân Mã).',
  },
  'b09l3.d6.purpose': {
    en: 'The central Soldier is guarded, and a new piece is in play.',
    vi: 'Tốt đầu đã được bảo vệ, và thêm một quân đã ra trận.',
  },
  'b09l3.d6.key': {
    en: 'If Red takes anyway (C5+4), you take the Cannon back: a Cannon for a Soldier is a bad trade for Red.',
    vi: 'Nếu Đỏ vẫn ăn (P5.4), bạn ăn lại Pháo: đổi một Pháo lấy một Tốt là thiệt cho Đỏ.',
  },
  'b09l3.d6.error': {
    en: 'That move left the central Soldier unguarded: C5+4 takes it for free.',
    vi: 'Nước đó để Tốt đầu không được bảo vệ: P5.4 ăn không con Tốt.',
  },
  'b09l3.d6.tempt': {
    en: 'H8+7 develops, but there the Horse’s leg toward the central Soldier is blocked by your own Cannon right beside it. It does not guard the Soldier, and C5+4 takes it.',
    vi: 'M8.7 có ra quân, nhưng ở đó chân Mã hướng về Tốt đầu bị chính Pháo của bạn đứng sát bên cản lại. Nó không bảo vệ được con Tốt, và P5.4 sẽ ăn.',
  },
  'b09l3.d5.p': {
    en: 'Red’s central Cannon attacks your central Soldier. Guard it with a move that also develops a piece.',
    vi: 'Pháo đầu của Đỏ đang dọa Tốt đầu của bạn. Hãy bảo vệ nó bằng một nước đồng thời ra quân.',
  },
  'b09l3.d5.hint': {
    en: 'Which of your pieces can come out and guard the central Soldier in one move?',
    vi: 'Quân nào của bạn có thể ra trận và bảo vệ Tốt đầu chỉ trong một nước?',
  },
  'b09l3.d5.purpose': {
    en: 'The central Soldier is guarded, and a new piece is in play.',
    vi: 'Tốt đầu đã được bảo vệ, và thêm một quân đã ra trận.',
  },
  'b09l3.d5.key': {
    en: 'If Red takes anyway (C5+4), you take the Cannon back: Red gives a Cannon for a Soldier.',
    vi: 'Nếu Đỏ vẫn ăn (P5.4), bạn ăn lại Pháo: Đỏ mất một Pháo để đổi lấy một Tốt.',
  },
  'b09l3.d5.error': {
    en: 'That move left the central Soldier unguarded: C5+4 takes it for free.',
    vi: 'Nước đó để Tốt đầu không được bảo vệ: P5.4 ăn không con Tốt.',
  },
  'b09l3.d5.tempt': {
    en: 'P5+1 only moves the Soldier along the Cannon’s file. It is still attacked: C5+3 takes it.',
    vi: 'B5.1 chỉ đẩy con Tốt đi trên cùng đường của Pháo. Nó vẫn bị dọa: P5.3 ăn được.',
  },
  'b09l3.d7.p': {
    en: 'Your move as Black. Develop a piece without leaving anything loose.',
    vi: 'Đến lượt Đen. Hãy ra quân mà không để quân nào bị bỏ ngỏ.',
  },
  'b09l3.d7.purpose': {
    en: 'The central Soldier is guarded against the central Cannon, and nothing is left loose.',
    vi: 'Tốt đầu đã được bảo vệ trước Pháo đầu, và không quân nào bị bỏ ngỏ.',
  },
  'b09l3.d7.key': {
    en: 'Red would like C5+4, but your guard takes the Cannon back. Expect Red to keep developing instead.',
    vi: 'Đỏ muốn đi P5.4, nhưng quân bảo vệ của bạn sẽ ăn lại Pháo. Nhiều khả năng Đỏ sẽ tiếp tục ra quân.',
  },
  'b09l3.d7.error': {
    en: 'Before you move, check what your move leaves behind: the central Soldier facing the Cannon, and the Horse next to your Chariot.',
    vi: 'Trước khi đi, hãy kiểm tra nước đi để lại gì phía sau: Tốt đầu đang đối mặt với Pháo, và con Mã cạnh Xe của bạn.',
  },
  'b09l3.d7.tempt': {
    en: 'R9+1 develops the Chariot, but the Horse beside it loses its only guard: Red’s other Cannon jumps over yours and takes it, C2+7.',
    vi: 'X9.1 ra Xe, nhưng con Mã bên cạnh mất quân bảo vệ duy nhất: Pháo còn lại của Đỏ nhảy qua Pháo của bạn và ăn Mã, P2.7.',
  },
  'b09l3.d7.e8': {
    en: 'R1=5 also guards the central Soldier: the Chariot would take back. It works, but no new piece came out, and the Chariot now stands in front of its own General.',
    vi: 'X1-5 cũng bảo vệ được Tốt đầu: Xe sẽ ăn lại. Cách này được, nhưng không có quân mới nào ra trận, và Xe lại đứng chắn trước Tướng của mình.',
  },
  'b09l3.d7.i8': {
    en: 'The Horse next to your Chariot loses its only guard: Red’s Cannon jumps over your Cannon and takes it (C2+7).',
    vi: 'Con Mã cạnh Xe mất quân bảo vệ duy nhất: Pháo của Đỏ nhảy qua Pháo của bạn và ăn Mã (P2.7).',
  },
  'b09l3.l8.p': {
    en: 'Play two moves as Black. Develop your pieces and keep every piece safe.',
    vi: 'Cầm quân Đen đi hai nước. Hãy ra quân và giữ an toàn cho mọi quân.',
  },
  'b09l3.l8.hint': {
    en: 'Before you move, look at what each enemy Cannon aims at.',
    vi: 'Trước khi đi, hãy xem mỗi khẩu Pháo của đối phương đang nhắm vào đâu.',
  },
  'b09l3.l8.develop': {
    en: 'Another piece comes out, and nothing is left loose.',
    vi: 'Thêm một quân ra trận, và không quân nào bị bỏ ngỏ.',
  },
  'b09l3.l8.done': {
    en: 'Well played: the central Soldier is guarded and two of your pieces are developed.',
    vi: 'Chơi tốt: Tốt đầu đã được bảo vệ và hai quân của bạn đã ra trận.',
  },
  'b09l3.l8.h6done': {
    en: 'Your Cannon guards the central Soldier. That works; a Horse move would also have developed a new piece.',
    vi: 'Pháo của bạn bảo vệ Tốt đầu. Cách này được; một nước Mã thì còn đưa thêm một quân mới ra trận.',
  },
  'b09l3.l8.purpose': {
    en: 'You met the threat to your central Soldier with a developing move, then brought out another piece without leaving anything loose.',
    vi: 'Bạn đã hóa giải mối đe dọa với Tốt đầu bằng một nước ra quân, rồi đưa thêm một quân ra mà không để quân nào bị bỏ ngỏ.',
  },
  'b09l3.l8.key': {
    en: 'Red keeps developing with a Horse. Note that Red’s other Cannon still stands on its home point and looks up your 8th file.',
    vi: 'Đỏ tiếp tục ra Mã. Hãy để ý Pháo còn lại của Đỏ vẫn đứng ở chỗ cũ và nhìn thẳng lên cột 8 của bạn.',
  },
  'b09l3.l8.error': {
    en: 'That move left a piece loose or did not bring out a new piece. Before each move, check what every enemy Cannon aims at.',
    vi: 'Nước đó để một quân bị bỏ ngỏ hoặc không đưa thêm quân mới ra. Trước mỗi nước, hãy kiểm tra mỗi khẩu Pháo đối phương nhắm vào đâu.',
  },
  'b09l3.l8.tempt': {
    en: 'R9+1 brings out a Chariot, but the Horse beside it loses its only guard: Red’s Cannon on its home point jumps over your Cannon and takes it (C2+7).',
    vi: 'X9.1 ra Xe, nhưng con Mã bên cạnh mất quân bảo vệ duy nhất: Pháo của Đỏ ở chỗ cũ nhảy qua Pháo của bạn và ăn Mã (P2.7).',
  },
  'b09l3.r.g7': {
    en: 'H8+7 develops a Horse toward the centre and guards the central Soldier.',
    vi: 'M8.7 đưa Mã vào giữa và bảo vệ Tốt đầu.',
  },
  'b09l3.r.c7': {
    en: 'H2+3 develops a Horse toward the centre and guards the central Soldier: just as good as H8+7.',
    vi: 'M2.3 đưa Mã vào giữa và bảo vệ Tốt đầu: tốt ngang với M8.7.',
  },
  'b09l3.r.cannon6': {
    en: 'This guards the central Soldier too: your Cannon would take back, with a Soldier on its rank as the screen. It works, but a Horse move would also develop a piece that has to come out anyway.',
    vi: 'Nước này cũng bảo vệ được Tốt đầu: Pháo của bạn sẽ ăn lại, lấy một con Tốt cùng hàng làm ngòi. Cách này được, nhưng một nước Mã còn đưa ra một quân đằng nào cũng phải ra.',
  },
  'b09l3.r.general': {
    en: 'The General steps out for no reason: it guards nothing and opens lines toward your palace.',
    vi: 'Tướng bước ra mà không có lý do: nó không bảo vệ được gì và còn mở đường vào cung của bạn.',
  },
  'b09l3.r.advisor': {
    en: 'An Advisor move develops nothing here and does not answer the threat.',
    vi: 'Nước Sĩ ở đây không ra thêm quân nào và không hóa giải được mối đe dọa.',
  },
  'b09l3.r.run': {
    en: 'The Soldier stays on the Cannon’s file, so it is still attacked.',
    vi: 'Con Tốt vẫn nằm trên đường của Pháo, nên vẫn bị dọa.',
  },
  'b09l3.r.copy': {
    en: 'A central Cannon of your own is a real opening (you will meet it later), but it does not guard the central Soldier.',
    vi: 'Tự đặt Pháo đầu cũng là một khai cuộc thật (bạn sẽ gặp sau), nhưng nó không bảo vệ Tốt đầu.',
  },
  'b09l3.r.chariot': {
    en: '“Chariots out early” is a good rule, but first answer the threat: the central Soldier is still loose.',
    vi: '“Ra Xe sớm” là quy tắc tốt, nhưng trước hết hãy hóa giải mối đe dọa: Tốt đầu vẫn bị bỏ ngỏ.',
  },
  'b09l3.r.grab': {
    en: 'Cannon takes Horse, Chariot takes Cannon: at best an even trade, and it helps the opponent’s Chariot into play.',
    vi: 'Pháo ăn Mã, Xe ăn lại Pháo: cùng lắm là đổi ngang, mà còn giúp Xe đối phương ra trận.',
  },
  'b09l3.r.edge': {
    en: 'A Horse on the edge reaches few points. Bring Horses toward the centre.',
    vi: 'Mã ở biên đi được ít điểm. Hãy đưa Mã vào giữa.',
  },
  'b09-g1.p': {
    en: 'Play the first moves as Red. Bring your pieces into play and keep every piece safe.',
    vi: 'Cầm quân Đỏ đi những nước đầu tiên. Hãy đưa quân ra trận và giữ an toàn cho mọi quân.',
  },
  'b09-g1.r.horse': { en: 'Develops a Horse toward the centre.', vi: 'Đưa một con Mã vào giữa.' },
  'b09-g1.r.chariot': { en: 'Brings a Chariot into play.', vi: 'Đưa một Xe ra trận.' },
  'b09-g1.r.cannon': {
    en: 'The central Cannon: a classic first move that aims at the opponent’s central Soldier.',
    vi: 'Pháo đầu: một nước khai cuộc kinh điển nhắm vào Tốt đầu của đối phương.',
  },
  'b09-g1.r.elephant': {
    en: 'An Elephant to the centre: solid, it strengthens your defence.',
    vi: 'Lên Tượng giữa: vững chắc, củng cố phòng thủ.',
  },
  'b09-g1.r.soldier': {
    en: 'One step with a Soldier opens a road for a Horse: a sound developing move.',
    vi: 'Tiến một bước Tốt mở đường cho Mã: một nước ra quân tốt.',
  },
  'b09-g1.r.capture': {
    en: 'This capture gives back more than it wins: count the recapture before you take.',
    vi: 'Nước ăn quân này mất lại nhiều hơn được: hãy tính nước ăn lại trước khi ăn.',
  },
  'b09l3.d6.g7': {
    en: 'The Horse’s leg toward the central Soldier is blocked by your Cannon right beside it, so this Horse does not guard the Soldier.',
    vi: 'Chân Mã hướng về Tốt đầu bị Pháo của bạn đứng sát bên cản, nên con Mã này không bảo vệ được con Tốt.',
  },
  'b09l3.l8.h9': {
    en: 'R9=8 is the usual developing move, but here Red’s other Cannon, still on its home point, jumps over your Cannon and takes the Chariot (C2+7).',
    vi: 'X9-8 là nước ra quân thường gặp, nhưng ở đây Pháo còn lại của Đỏ, vẫn ở chỗ cũ, nhảy qua Pháo của bạn và ăn Xe (P2.7).',
  },
  'b09-g1.r.trade': {
    en: 'An even trade: it does not help your development.',
    vi: 'Đổi quân ngang nhau: không giúp bạn ra quân.',
  },
  'b09-g1.r.again': {
    en: 'The same piece moves again while others are still at home. Bring out a new piece first.',
    vi: 'Cùng một quân lại đi tiếp trong khi các quân khác vẫn chưa ra. Hãy đưa quân mới ra trước.',
  },

  // ---------- New course: b09 lessons b09l1, b09l2, b09l4 + check pool b09-check (S3.3.b; b09l3 + b09-g1 above, S2.14) ----------
  'b09l1.title': { en: 'Why develop?', vi: 'Vì sao phải ra quân?' },
  'b09l2.title': { en: 'Get the Chariots out', vi: 'Đưa Xe ra trận' },
  'b09l4.title': { en: 'First moves by principle, both colours', vi: 'Những nước đầu theo nguyên tắc, với cả hai bên' },
  'b09.p.back': {
    en: 'Find a safe move that brings a back-rank piece, a Horse or a Chariot, into play.',
    vi: 'Hãy tìm một nước an toàn đưa một quân ở hàng cuối, Mã hoặc Xe, vào cuộc.',
  },
  'b09.p.char': { en: 'Bring a Chariot into play safely.', vi: 'Hãy đưa một quân Xe vào cuộc một cách an toàn.' },
  'b09.p.cc': {
    en: 'Red’s central Cannon attacks your central Soldier. Develop a piece that protects it.',
    vi: 'Pháo đầu của Đỏ đang tấn công Tốt đầu của bạn. Hãy ra một quân bảo vệ nó.',
  },
  'b09.p.line': {
    en: 'Play the first moves by principle: each move, bring a Horse or a Chariot into play and leave nothing hanging.',
    vi: 'Hãy đi những nước đầu theo nguyên tắc: mỗi nước, đưa một quân Mã hoặc Xe vào cuộc và không để quân nào bị bỏ ngỏ.',
  },
  'b09.r.develops': {
    en: 'Good: a Horse or a Chariot comes into play, and nothing is left hanging.',
    vi: 'Tốt: một quân Mã hoặc Xe vào cuộc, và không quân nào bị bỏ ngỏ.',
  },
  'b09.r.chariot': { en: 'Good: a Chariot comes into play, and nothing is left hanging.', vi: 'Tốt: một quân Xe vào cuộc, và không quân nào bị bỏ ngỏ.' },
  'b09.r.loses': { en: 'That loses material at once.', vi: 'Nước đó mất quân ngay.' },
  'b09.r.later': {
    en: 'Nothing is lost at once, but after the best replies you are down material.',
    vi: 'Chưa mất gì ngay, nhưng sau các nước đáp hay nhất, bạn bị thiệt quân.',
  },
  'b09.r.trade': {
    en: 'Nothing is lost at once, but your opponent can then trade a Horse for your Cannon, a small loss.',
    vi: 'Chưa mất gì ngay, nhưng sau đó đối phương có thể đổi Mã lấy Pháo của bạn, thiệt một chút.',
  },
  'b09.r.edge': {
    en: 'It develops, but a Horse on the edge reaches fewer points: toward the centre is better.',
    vi: 'Nước đó có ra quân, nhưng Mã ở biên kiểm soát ít điểm hơn: nhảy vào phía giữa thì tốt hơn.',
  },
  'b09.r.general': { en: 'Moving the General or an Advisor now brings no piece into play.', vi: 'Đi Tướng hoặc Sĩ lúc này không đưa thêm quân nào vào cuộc.' },
  'b09.r.nodev': { en: 'Safe, but it brings no Horse or Chariot into play.', vi: 'An toàn, nhưng không đưa thêm Mã hay Xe nào vào cuộc.' },
  'b09.t.m1': {
    en: 'This is a usual move in other positions, but here it loses material: check what your opponent can capture after it.',
    vi: 'Nước này quen thuộc ở những thế cờ khác, nhưng ở đây nó làm mất quân: hãy xem đối phương ăn được gì sau nước đó.',
  },
  'b09.t.m3': {
    en: 'Moving the General or an Advisor now brings no piece into play, while your opponent keeps developing.',
    vi: 'Đi Tướng hoặc Sĩ lúc này không đưa thêm quân nào vào cuộc, trong khi đối phương tiếp tục ra quân.',
  },
  'b09.fb.back.purpose': {
    en: 'Your move brings a Horse or a Chariot into play, and nothing is left hanging.',
    vi: 'Nước đi của bạn đưa một quân Mã hoặc Xe vào cuộc, và không quân nào bị bỏ ngỏ.',
  },
  'b09.fb.back.key': { en: 'Your opponent cannot win material after it.', vi: 'Sau nước đó, đối phương không ăn được quân nào có lợi.' },
  'b09.fb.back.error': {
    en: 'Look for a Horse or a Chariot that has not moved yet, and check that the move leaves nothing undefended.',
    vi: 'Hãy tìm quân Mã hoặc Xe chưa đi, và kiểm tra rằng nước đó không để quân nào không được bảo vệ.',
  },
  'b09.fb.char.purpose': { en: 'A Chariot comes into play, and nothing is left hanging.', vi: 'Một quân Xe vào cuộc, và không quân nào bị bỏ ngỏ.' },
  'b09.fb.char.key': { en: 'Your opponent cannot win material after it.', vi: 'Sau nước đó, đối phương không ăn được quân nào có lợi.' },
  'b09.fb.char.error': {
    en: 'Bring out a Chariot that has not moved yet, but first check which files the opponent’s Cannons can use.',
    vi: 'Hãy đưa ra quân Xe chưa đi, nhưng trước hết hãy xem Pháo của đối phương dùng được những cột nào.',
  },
  'b09.fb.cc.purpose': {
    en: 'Your Horse comes out and protects the central Soldier against the central Cannon.',
    vi: 'Mã của bạn ra quân và bảo vệ Tốt đầu trước Pháo đầu.',
  },
  'b09.fb.cc.key': { en: 'Your opponent cannot win material after it.', vi: 'Sau nước đó, đối phương không ăn được quân nào có lợi.' },
  'b09.fb.cc.error': {
    en: 'The central Cannon attacks your central Soldier: develop a piece that also protects it.',
    vi: 'Pháo đầu đang tấn công Tốt đầu của bạn: hãy ra một quân đồng thời bảo vệ nó.',
  },
  'b09.fb.line.purpose': {
    en: 'You developed by principle, and nothing was left hanging.',
    vi: 'Bạn đã ra quân theo nguyên tắc, và không quân nào bị bỏ ngỏ.',
  },
  'b09.fb.line.key': {
    en: 'Whatever your opponent answered, another developing move was ready.',
    vi: 'Dù đối phương đáp thế nào, bạn vẫn có sẵn một nước ra quân khác.',
  },
  'b09.fb.line.error': {
    en: 'Each move, bring out a Horse or a Chariot that has not moved yet, and leave nothing undefended.',
    vi: 'Mỗi nước, hãy đưa ra một quân Mã hoặc Xe chưa đi, và không để quân nào không được bảo vệ.',
  },
  'b09.l.done': { en: 'Good: your pieces are coming into play.', vi: 'Tốt: các quân của bạn đang vào cuộc.' },
  'b09.l.hint': { en: 'Which Horse or Chariot has not moved yet?', vi: 'Quân Mã hoặc Xe nào chưa đi?' },
  'b09l1-01.text': {
    en: 'Count the developed pieces: Horses, Chariots and Cannons that have left their starting points. Red has four in play, a Cannon, two Horses and a Chariot. Black has moved only Soldiers and the General, so none of its fighting pieces can join the game yet. Undeveloped pieces do not fight.',
    vi: 'Hãy đếm số quân đã ra: Mã, Xe và Pháo đã rời điểm xuất phát. Đỏ có bốn quân trong cuộc: một Pháo, hai Mã và một Xe. Đen mới chỉ đi Tốt và Tướng, nên chưa quân chiến đấu nào của Đen tham gia được. Quân chưa ra thì không chiến đấu.',
  },
  'b09l1-02.text': {
    en: 'Moving one piece again and again does not develop the others. Red has made three moves with the same Cannon and still has one piece in play, while Black has brought out both Horses. Count the developed pieces of both sides after a few moves.',
    vi: 'Đi một quân hết lần này đến lần khác không giúp các quân khác ra trận. Đỏ đã đi cùng một quân Pháo ba lần và vẫn chỉ có một quân trong cuộc, trong khi Đen đã đưa ra cả hai Mã. Sau vài nước, hãy đếm số quân đã ra của cả hai bên.',
  },
  'b09l1-03.text': {
    en: 'Grabbing a Soldier is not always good. Red’s Cannon spent three moves to take a Soldier, and Black’s Horse now attacks it (highlighted), so Red must spend yet another move on the same piece while Black keeps developing.',
    vi: 'Ăn một quân Tốt không phải lúc nào cũng tốt. Pháo Đỏ mất ba nước để ăn một Tốt, và giờ Mã Đen tấn công nó (được tô sáng), nên Đỏ lại phải tốn thêm một nước cho cùng quân đó trong khi Đen tiếp tục ra quân.',
  },
  'b09l1-04.prompt': { en: 'Which side is better developed?', vi: 'Bên nào ra quân tốt hơn?' },
  'b09l1-04.a.t': { en: 'Black: two Horses and two Chariots are in play, and Red has none', vi: 'Đen: hai Mã và hai Xe đã vào cuộc, còn Đỏ chưa có quân nào' },
  'b09l1-04.a': {
    en: 'Right: count the Horses, Chariots and Cannons off their starting points. Black has four, Red none.',
    vi: 'Đúng: hãy đếm Mã, Xe và Pháo đã rời điểm xuất phát. Đen có bốn, Đỏ không có quân nào.',
  },
  'b09l1-04.b.t': { en: 'Red: its Soldiers and its General have moved forward', vi: 'Đỏ: Tốt và Tướng của Đỏ đã tiến lên' },
  'b09l1-04.b': {
    en: 'No: Soldier and General moves bring no Horse, Chariot or Cannon into play.',
    vi: 'Không: đi Tốt và Tướng không đưa Mã, Xe hay Pháo nào vào cuộc.',
  },
  'b09l1-04.c.t': { en: 'Neither: both sides have made four moves', vi: 'Không bên nào: cả hai bên đều đã đi bốn nước' },
  'b09l1-04.c': {
    en: 'No: the number of moves is the same, but only Black’s moves brought pieces into play.',
    vi: 'Không: số nước đi bằng nhau, nhưng chỉ các nước của Đen mới đưa quân vào cuộc.',
  },
  'b09l1-05.prompt': { en: 'Which side is better developed?', vi: 'Bên nào ra quân tốt hơn?' },
  'b09l1-05.a.t': {
    en: 'Red: a Cannon, a Horse and a Chariot are in play, and you have none',
    vi: 'Đỏ: một Pháo, một Mã và một Xe đã vào cuộc, còn bạn chưa có quân nào',
  },
  'b09l1-05.a': {
    en: 'Right: Red has three pieces in play; your two Soldier moves brought none.',
    vi: 'Đúng: Đỏ có ba quân trong cuộc; hai nước đi Tốt của bạn chưa đưa quân nào ra.',
  },
  'b09l1-05.b.t': { en: 'You: two of your Soldiers have already advanced', vi: 'Bạn: hai quân Tốt của bạn đã tiến lên' },
  'b09l1-05.b': {
    en: 'No: advancing Soldiers does not count as development; count Horses, Chariots and Cannons.',
    vi: 'Không: tiến Tốt không được tính là ra quân; hãy đếm Mã, Xe và Pháo.',
  },
  'b09l1-05.c.t': {
    en: 'It does not matter yet: the opening is a memorised sequence anyway',
    vi: 'Chưa quan trọng: dù sao khai cuộc cũng chỉ là một chuỗi nước học thuộc',
  },
  'b09l1-05.c': {
    en: 'No: openings are played by purpose, not by memory, and Red is already three pieces ahead in development.',
    vi: 'Không: khai cuộc được chơi theo mục đích chứ không theo trí nhớ, và Đỏ đã ra trước ba quân.',
  },
  'b09l2-01.text': {
    en: 'Chariots are the strongest pieces, but in the corner they do nothing. Here Red’s Chariot has come out to the point its Horse left, and Black’s Chariot has come out the same way (both highlighted). Bring a Chariot into play early, once the Horse has made room.',
    vi: 'Xe là quân mạnh nhất, nhưng nằm ở góc thì chẳng làm được gì. Ở đây Xe Đỏ đã ra điểm mà quân Mã của nó vừa rời đi, và Xe Đen cũng ra theo cách đó (cả hai được tô sáng). Hãy sớm đưa Xe vào cuộc, khi Mã đã nhường chỗ.',
  },
  'b09l2-02.text': {
    en: 'Moving the General early brings no piece into play. Red has spent two moves on the General and has nothing developed, while Black has brought out a Horse and a Chariot. The General is safest at home behind its Advisors.',
    vi: 'Đi Tướng sớm không đưa quân nào vào cuộc. Đỏ đã tốn hai nước cho quân Tướng và chưa ra quân nào, trong khi Đen đã đưa ra một Mã và một Xe. Tướng an toàn nhất khi ở nhà, sau các quân Sĩ.',
  },
  'b09l2-03.prompt': { en: 'Which move brings a Chariot into play safely?', vi: 'Nước nào đưa một quân Xe vào cuộc an toàn?' },
  'b09l2-03.a.t': { en: 'Bring the Chariot out to the point the Horse left', vi: 'Đưa Xe ra điểm mà quân Mã đã rời đi' },
  'b09l2-03.a': { en: 'Right: the Chariot comes into play, and nothing is left hanging.', vi: 'Đúng: Xe vào cuộc, và không quân nào bị bỏ ngỏ.' },
  'b09l2-03.b.t': { en: 'Step the General up', vi: 'Đưa Tướng lên' },
  'b09l2-03.b': { en: 'No: the General move brings no piece into play.', vi: 'Không: nước đi Tướng không đưa quân nào vào cuộc.' },
  'b09l2-03.c.t': { en: 'Move the Horse again, to the edge', vi: 'Đi quân Mã thêm lần nữa, ra biên' },
  'b09l2-03.c': {
    en: 'No: the Horse has already moved; moving it again brings nothing new into play, and on the edge it reaches fewer points.',
    vi: 'Không: quân Mã đã đi rồi; đi nó thêm lần nữa không đưa quân mới nào vào cuộc, và ở biên nó kiểm soát ít điểm hơn.',
  },
  'b09l2-04.prompt': { en: 'Which move brings a Chariot into play safely?', vi: 'Nước nào đưa một quân Xe vào cuộc an toàn?' },
  'b09l2-04.a.t': { en: 'Lift the Chariot one point forward', vi: 'Tiến Xe lên một điểm' },
  'b09l2-04.a': { en: 'Right: the Chariot comes into play, and nothing is left hanging.', vi: 'Đúng: Xe vào cuộc, và không quân nào bị bỏ ngỏ.' },
  'b09l2-04.b.t': { en: 'Move the Chariot to the point the Horse left', vi: 'Đưa Xe sang điểm mà quân Mã đã rời đi' },
  'b09l2-04.b': {
    en: 'No: on that file Red’s Cannon takes the Chariot, jumping over your Cannon.',
    vi: 'Không: trên cột đó Pháo Đỏ ăn Xe của bạn, nhảy qua quân Pháo của bạn.',
  },
  'b09l2-04.c.t': { en: 'Step the General up', vi: 'Đưa Tướng lên' },
  'b09l2-04.c': { en: 'No: the General move brings no piece into play.', vi: 'Không: nước đi Tướng không đưa quân nào vào cuộc.' },
  'b09l4-01.text': {
    en: 'An opening is not a list to memorise. Red began with a Cannon move and Black answered with a Horse, but the other Horse, or a different first move, can serve the same purpose. Ask what each move does: it brings a piece into play, protects what is attacked and keeps the General safe.',
    vi: 'Khai cuộc không phải một danh sách để học thuộc. Đỏ mở đầu bằng một nước Pháo và Đen đáp bằng một quân Mã, nhưng quân Mã kia, hay một nước đầu khác, cũng có thể phục vụ cùng mục đích. Hãy hỏi mỗi nước làm được gì: đưa một quân vào cuộc, bảo vệ quân bị tấn công và giữ Tướng an toàn.',
  },
  'b09l4-02.prompt': {
    en: 'Red opened with a Cannon move. Which answers follow the principles? Tick all of them.',
    vi: 'Đỏ mở đầu bằng một nước Pháo. Những nước đáp nào theo đúng nguyên tắc? Hãy chọn tất cả.',
  },
  'b09l4-02.a.t': { en: 'Bring the right-hand Horse toward the centre', vi: 'Nhảy Mã bên phải vào phía giữa' },
  'b09l4-02.a': {
    en: 'Right: a Horse comes out toward the centre, and nothing is left hanging.',
    vi: 'Đúng: một quân Mã ra phía giữa, và không quân nào bị bỏ ngỏ.',
  },
  'b09l4-02.b.t': { en: 'Lift the left-hand Chariot one point forward', vi: 'Tiến Xe bên trái lên một điểm' },
  'b09l4-02.b': {
    en: 'Right: the Chariot comes into play, and nothing is left hanging; there is more than one good first move.',
    vi: 'Đúng: Xe vào cuộc, và không quân nào bị bỏ ngỏ; có nhiều hơn một nước đầu tốt.',
  },
  'b09l4-02.c.t': { en: 'Step the General up', vi: 'Đưa Tướng lên' },
  'b09l4-02.c': { en: 'No: the General move brings no piece into play.', vi: 'Không: nước đi Tướng không đưa quân nào vào cuộc.' },
  'b09l4-03.prompt': {
    en: 'Black answered with a Horse. Which moves follow the principles? Tick all of them.',
    vi: 'Đen đáp bằng một quân Mã. Những nước nào theo đúng nguyên tắc? Hãy chọn tất cả.',
  },
  'b09l4-03.a.t': { en: 'Bring the right-hand Horse toward the centre', vi: 'Nhảy Mã bên phải vào phía giữa' },
  'b09l4-03.a': {
    en: 'Right: a Horse comes out toward the centre, and nothing is left hanging.',
    vi: 'Đúng: một quân Mã ra phía giữa, và không quân nào bị bỏ ngỏ.',
  },
  'b09l4-03.b.t': { en: 'Bring the left-hand Horse toward the centre', vi: 'Nhảy Mã bên trái vào phía giữa' },
  'b09l4-03.b': {
    en: 'Right: the other Horse does the same job; there is more than one good move.',
    vi: 'Đúng: quân Mã kia cũng làm được việc đó; có nhiều hơn một nước tốt.',
  },
  'b09l4-03.c.t': { en: 'Step the General up', vi: 'Đưa Tướng lên' },
  'b09l4-03.c': { en: 'No: the General move brings no piece into play.', vi: 'Không: nước đi Tướng không đưa quân nào vào cuộc.' },
  'b09-c03.prompt': { en: 'Which side is better developed?', vi: 'Bên nào ra quân tốt hơn?' },
  'b09-c03.a.t': { en: 'Black: two Horses and a Chariot are in play, and Red has none', vi: 'Đen: hai Mã và một Xe đã vào cuộc, còn Đỏ chưa có quân nào' },
  'b09-c03.a': { en: 'Right: Black has three pieces in play, Red none.', vi: 'Đúng: Đen có ba quân trong cuộc, Đỏ không có quân nào.' },
  'b09-c03.b.t': { en: 'Red: its General and Soldiers have moved forward', vi: 'Đỏ: Tướng và Tốt của Đỏ đã tiến lên' },
  'b09-c03.b': {
    en: 'No: General and Soldier moves bring no Horse, Chariot or Cannon into play.',
    vi: 'Không: đi Tướng và Tốt không đưa Mã, Xe hay Pháo nào vào cuộc.',
  },
  'b09-c03.c.t': { en: 'Neither: both sides have made three moves', vi: 'Không bên nào: cả hai bên đều đã đi ba nước' },
  'b09-c03.c': {
    en: 'No: the number of moves is the same, but only Black’s moves brought pieces into play.',
    vi: 'Không: số nước đi bằng nhau, nhưng chỉ các nước của Đen mới đưa quân vào cuộc.',
  },
  'b09-c04.prompt': { en: 'Which side is better developed?', vi: 'Bên nào ra quân tốt hơn?' },
  'b09-c04.a.t': { en: 'Red: two Horses and a Chariot are in play, and you have none', vi: 'Đỏ: hai Mã và một Xe đã vào cuộc, còn bạn chưa có quân nào' },
  'b09-c04.a': {
    en: 'Right: Red has three pieces in play; your Soldier moves brought none.',
    vi: 'Đúng: Đỏ có ba quân trong cuộc; các nước đi Tốt của bạn chưa đưa quân nào ra.',
  },
  'b09-c04.b.t': { en: 'You: two of your Soldiers have already advanced', vi: 'Bạn: hai quân Tốt của bạn đã tiến lên' },
  'b09-c04.b': {
    en: 'No: advancing Soldiers does not count as development; count Horses, Chariots and Cannons.',
    vi: 'Không: tiến Tốt không được tính là ra quân; hãy đếm Mã, Xe và Pháo.',
  },
  'b09-c04.c.t': {
    en: 'It does not matter yet: the opening is a memorised sequence anyway',
    vi: 'Chưa quan trọng: dù sao khai cuộc cũng chỉ là một chuỗi nước học thuộc',
  },
  'b09-c04.c': {
    en: 'No: openings are played by purpose, not by memory, and Red is already three pieces ahead in development.',
    vi: 'Không: khai cuộc được chơi theo mục đích chứ không theo trí nhớ, và Đỏ đã ra trước ba quân.',
  },
  'b09-c12.prompt': {
    en: 'Red’s central Cannon attacks your central Soldier. Which move answers it by principle?',
    vi: 'Pháo đầu của Đỏ đang tấn công Tốt đầu của bạn. Nước nào đáp lại đúng nguyên tắc?',
  },
  'b09-c12.a.t': { en: 'Bring out the Horse that protects the central Soldier', vi: 'Ra quân Mã bảo vệ Tốt đầu' },
  'b09-c12.a': { en: 'Right: the Horse comes out and defends the central Soldier.', vi: 'Đúng: Mã ra quân và bảo vệ Tốt đầu.' },
  'b09-c12.b.t': { en: 'Lift the Chariot one point forward', vi: 'Tiến Xe lên một điểm' },
  'b09-c12.b': {
    en: 'No: the Chariot move leaves the central Soldier undefended, and the Cannon takes it.',
    vi: 'Không: nước đi Xe để Tốt đầu không được bảo vệ, và Pháo ăn nó.',
  },
  'b09-c12.c.t': { en: 'Step the General up', vi: 'Đưa Tướng lên' },
  'b09-c12.c': {
    en: 'No: the General move brings nothing into play and leaves the central Soldier undefended.',
    vi: 'Không: nước đi Tướng không đưa quân nào vào cuộc và để Tốt đầu không được bảo vệ.',
  },
  'b09-c16.prompt': {
    en: 'Which moves follow the opening principles? Tick all of them.',
    vi: 'Những nước nào theo đúng nguyên tắc khai cuộc? Hãy chọn tất cả.',
  },
  'b09-c16.a.t': { en: 'Bring the right-hand Horse toward the centre', vi: 'Nhảy Mã bên phải vào phía giữa' },
  'b09-c16.a': {
    en: 'Right: a Horse comes out toward the centre, and nothing is left hanging.',
    vi: 'Đúng: một quân Mã ra phía giữa, và không quân nào bị bỏ ngỏ.',
  },
  'b09-c16.b.t': { en: 'Lift the left-hand Chariot two points forward', vi: 'Tiến Xe bên trái lên hai điểm' },
  'b09-c16.b': { en: 'Right: the Chariot comes into play, and nothing is left hanging.', vi: 'Đúng: Xe vào cuộc, và không quân nào bị bỏ ngỏ.' },
  'b09-c16.c.t': { en: 'Step the General up', vi: 'Đưa Tướng lên' },
  'b09-c16.c': { en: 'No: the General move brings no piece into play.', vi: 'Không: nước đi Tướng không đưa quân nào vào cuộc.' },

  // ---------- New course: b10 "First complete games" (S3.3.c; lessons b10l1–b10l4, tasks b10-g1–g4 + check pool b10-check) ----------
  'b10.title': { en: 'First complete games', vi: 'Những ván cờ trọn vẹn đầu tiên' },
  'b10.desc': {
    en: 'Play whole games as Red and as Black with the safety routine, finish a won game with mate, and look back at a game to find where material was lost.',
    vi: 'Chơi trọn ván với bên Đỏ và bên Đen theo thói quen an toàn, kết thúc ván thắng bằng nước chiếu bí, và xem lại một ván để tìm chỗ bị mất quân.',
  },
  'b10l1.title': { en: 'A guided game as Red', vi: 'Một ván có hướng dẫn với bên Đỏ' },
  'b10l2.title': { en: 'A guided game as Black', vi: 'Một ván có hướng dẫn với bên Đen' },
  'b10l3.title': { en: 'Finishing a won game', vi: 'Kết thúc một ván đã thắng thế' },
  'b10l4.title': { en: 'Looking back', vi: 'Nhìn lại ván cờ' },
  'b10.p.safe': {
    en: 'A position from a game. Find a move that keeps all your pieces safe.',
    vi: 'Một thế cờ trong ván. Hãy tìm một nước giữ cho mọi quân của bạn được an toàn.',
  },
  'b10.p.mate1': {
    en: 'You are far ahead. Finish the game: mate in one move.',
    vi: 'Bạn đang hơn rất nhiều quân. Hãy kết thúc ván cờ: chiếu bí trong một nước.',
  },
  'b10.p.mate2': {
    en: 'You are far ahead. Find the first move of a mate in two that works against every defence.',
    vi: 'Bạn đang hơn rất nhiều quân. Hãy tìm nước đầu của đòn chiếu bí hai nước, đúng trước mọi cách chống đỡ.',
  },
  'b10.p.turn': {
    en: 'In the game, the next move lost material. Play a better move here.',
    vi: 'Trong ván cờ, nước tiếp theo đã làm mất quân. Hãy đi một nước tốt hơn ở đây.',
  },
  'b10.p.guided': {
    en: 'Play a game with a coach. For the first moves the coach asks the safety questions; then you usually play on alone. Each move: bring a Horse or a Chariot into play and leave nothing hanging.',
    vi: 'Hãy chơi một ván có người hướng dẫn. Ở những nước đầu, người hướng dẫn đặt các câu hỏi an toàn; sau đó, thường thì bạn tự chơi tiếp. Mỗi nước: đưa một quân Mã hoặc Xe vào cuộc và không để quân nào bị bỏ ngỏ.',
  },
  'b10.p.spot': {
    en: 'A position from a finished game. Which of these moves keeps all your pieces safe?',
    vi: 'Một thế cờ trong một ván đã chơi. Nước nào dưới đây giữ cho mọi quân của bạn được an toàn?',
  },
  'b10.o.safe': { en: 'Right: after this move none of your pieces can be taken for free.', vi: 'Đúng: sau nước này không quân nào của bạn bị ăn không.' },
  'b10.o.game': {
    en: 'This is the move played in the game: it left a piece where the opponent took it.',
    vi: 'Đây là nước đã đi trong ván: nó để một quân ở chỗ đối phương đã ăn.',
  },
  'b10.o.drops': { en: 'This move leaves a piece where your opponent takes it.', vi: 'Nước này để một quân ở chỗ đối phương ăn được.' },
  'b10.h.safe': {
    en: 'First ask: what does your opponent attack now? Then look for a move that protects it or moves it away.',
    vi: 'Trước hết hãy hỏi: đối phương đang tấn công quân nào? Rồi tìm nước bảo vệ quân đó hoặc đưa nó đi chỗ khác.',
  },
  'b10.h.mate1': {
    en: 'Look at every check you have. Which one leaves the General no escape?',
    vi: 'Hãy xem mọi nước chiếu bạn có. Nước nào khiến Tướng không còn đường thoát?',
  },
  'b10.h.turn': {
    en: 'In the game, a piece was left where the opponent could take it. Keep every piece protected.',
    vi: 'Trong ván cờ, một quân đã bị để ở chỗ đối phương ăn được. Hãy giữ cho mọi quân được bảo vệ.',
  },
  'b10.h.guided': {
    en: 'Bring out a Horse toward the centre, or a Chariot, and check that nothing is left hanging.',
    vi: 'Hãy đưa Mã ra phía giữa, hoặc đưa Xe ra, và kiểm tra rằng không quân nào bị bỏ ngỏ.',
  },
  'b10.r.safe': { en: 'Good: after this move none of your pieces can be taken for free.', vi: 'Tốt: sau nước này không quân nào của bạn bị ăn không.' },
  'b10.r.better': {
    en: 'Better than the game: after this move none of your pieces can be taken for free.',
    vi: 'Tốt hơn trong ván: sau nước này không quân nào của bạn bị ăn không.',
  },
  'b10.r.loses': { en: 'That loses material at once.', vi: 'Nước đó mất quân ngay.' },
  'b10.r.later': {
    en: 'Nothing is lost at once, but after the best replies you are down material.',
    vi: 'Chưa mất gì ngay, nhưng sau các nước đáp hay nhất, bạn bị thiệt quân.',
  },
  'b10.r.trade': {
    en: 'Nothing is lost at once, but after the best replies a trade leaves you slightly behind.',
    vi: 'Chưa mất gì ngay, nhưng sau các nước đáp hay nhất, một cuộc đổi quân khiến bạn thiệt một chút.',
  },
  'b10.r.risky': {
    en: 'Nothing is left hanging at once, but a few moves later you lose material.',
    vi: 'Chưa có quân nào bị bỏ ngỏ ngay, nhưng vài nước sau bạn bị mất quân.',
  },
  'b10.r.hangs': { en: 'After this move a piece of yours is left unprotected.', vi: 'Sau nước này một quân của bạn bị bỏ ngỏ.' },
  'b10.r.edge': {
    en: 'It develops, but a Horse on the edge reaches fewer points: toward the centre is better.',
    vi: 'Nước đó có ra quân, nhưng Mã ở biên kiểm soát ít điểm hơn: nhảy vào phía giữa thì tốt hơn.',
  },
  'b10.r.general': { en: 'Moving the General or an Advisor now brings no piece into play.', vi: 'Đi Tướng hoặc Sĩ lúc này không đưa thêm quân nào vào cuộc.' },
  'b10.r.nodev': { en: 'Safe, but it brings no Horse or Chariot into play.', vi: 'An toàn, nhưng không đưa thêm Mã hay Xe nào vào cuộc.' },
  'b10.r.develops': {
    en: 'Good: a Horse or a Chariot comes into play, and nothing is left hanging.',
    vi: 'Tốt: một quân Mã hoặc Xe vào cuộc, và không quân nào bị bỏ ngỏ.',
  },
  'b10.r.alone': {
    en: 'Good. From here you play on alone: before every move, ask what your opponent attacks and whether anything is left hanging.',
    vi: 'Tốt. Từ đây bạn tự chơi tiếp: trước mỗi nước, hãy hỏi đối phương đang tấn công gì và có quân nào bị bỏ ngỏ không.',
  },
  'b10.r.mate1': { en: 'Mate: the General is in check and has no move left.', vi: 'Chiếu bí: Tướng bị chiếu và không còn nước đi.' },
  'b10.r.mate2': { en: 'Right: whatever your opponent replies, you mate next move.', vi: 'Đúng: đối phương đáp thế nào thì nước sau bạn cũng chiếu bí.' },
  'b10.r.nomate': { en: 'This does not finish the game: your opponent can still defend.', vi: 'Nước này không kết thúc ván cờ: đối phương vẫn chống đỡ được.' },
  'b10.t.m1': {
    en: 'Being far ahead does not win by itself: this move does not finish the game, and your opponent gets time to fight back.',
    vi: 'Hơn nhiều quân không tự nhiên thắng: nước này không kết thúc ván cờ, và đối phương có thời gian phản công.',
  },
  'b10.t.m2': {
    en: 'Attacking does not mean you can ignore threats: after this move your opponent takes material first.',
    vi: 'Tấn công không có nghĩa là được bỏ qua các mối đe dọa: sau nước này đối phương ăn quân trước.',
  },
  'b10.t.game': {
    en: 'This is the move played in the game: it leaves a piece where your opponent takes it.',
    vi: 'Đây là nước đã đi trong ván: nó để một quân ở chỗ đối phương ăn được.',
  },
  'b10.t.general': {
    en: 'Moving the General now brings no piece into play, while your opponent keeps developing.',
    vi: 'Đi Tướng lúc này không đưa thêm quân nào vào cuộc, trong khi đối phương tiếp tục ra quân.',
  },
  'b10.fb.safe.purpose': {
    en: 'Your move answers the threat: none of your pieces can be taken for free.',
    vi: 'Nước đi của bạn đáp lại mối đe dọa: không quân nào của bạn bị ăn không.',
  },
  'b10.fb.safe.key': {
    en: 'Your opponent’s capture is no longer free: the piece is protected or has moved away.',
    vi: 'Nước ăn quân của đối phương không còn là ăn không: quân đó đã được bảo vệ hoặc đã tránh đi.',
  },
  'b10.fb.safe.error': {
    en: 'Before you move, ask what your opponent attacks, then check that the move leaves nothing undefended.',
    vi: 'Trước khi đi, hãy hỏi đối phương đang tấn công gì, rồi kiểm tra rằng nước đó không để quân nào không được bảo vệ.',
  },
  'b10.fb.mate.purpose': { en: 'You finish the game instead of only collecting more material.', vi: 'Bạn kết thúc ván cờ thay vì chỉ ăn thêm quân.' },
  'b10.fb.mate.key': { en: 'Every defence of your opponent still ends in mate.', vi: 'Mọi cách chống đỡ của đối phương vẫn dẫn đến bị chiếu bí.' },
  'b10.fb.mate.error': {
    en: 'Count the General’s escape points: a check that leaves one open does not mate.',
    vi: 'Hãy đếm các điểm thoát của Tướng: nước chiếu còn để hở một điểm thì không bí được.',
  },
  'b10.fb.turn.purpose': {
    en: 'Your move keeps every piece protected, which the game move did not.',
    vi: 'Nước đi của bạn giữ cho mọi quân được bảo vệ, điều mà nước trong ván đã không làm được.',
  },
  'b10.fb.turn.key': { en: 'Your opponent finds nothing to take for free.', vi: 'Đối phương không tìm được quân nào để ăn không.' },
  'b10.fb.turn.error': {
    en: 'Ask which of your pieces the opponent can take after your move, and keep it protected.',
    vi: 'Hãy hỏi đối phương ăn được quân nào của bạn sau nước đi, và giữ cho quân đó được bảo vệ.',
  },
  'b10.fb.game.purpose': { en: 'You brought your pieces into play and left nothing hanging.', vi: 'Bạn đã đưa quân vào cuộc và không để quân nào bị bỏ ngỏ.' },
  'b10.fb.game.key': { en: 'Your opponent’s replies took nothing for free.', vi: 'Các nước đáp của đối phương không ăn không được quân nào.' },
  'b10.fb.game.error': {
    en: 'Each move, bring out a Horse or a Chariot that has not moved yet, and leave nothing undefended.',
    vi: 'Mỗi nước, hãy đưa ra một quân Mã hoặc Xe chưa đi, và không để quân nào không được bảo vệ.',
  },
  'b10.coach.1': {
    en: 'Coach: your opponent has moved. First question: what does that move attack?',
    vi: 'Người hướng dẫn: đối phương vừa đi. Câu hỏi thứ nhất: nước đó tấn công gì?',
  },
  'b10.coach.2': {
    en: 'Coach: second question: after your next move, is any of your pieces left unprotected? Next move you ask yourself.',
    vi: 'Người hướng dẫn: câu hỏi thứ hai: sau nước tiếp theo của bạn, có quân nào bị bỏ ngỏ không? Từ nước sau, bạn tự hỏi.',
  },
  'b10.l.coachEnd': {
    en: 'The coach’s part of the game ends here. In the full games of this unit you ask the safety questions yourself.',
    vi: 'Phần hướng dẫn của ván cờ kết thúc ở đây. Trong những ván trọn vẹn của bài này, bạn tự đặt các câu hỏi an toàn.',
  },
  'b10l1-01.text': {
    en: 'In this unit you play whole games against a training partner. A game ends with mate, stalemate, or a training result: after 80 of your moves, after 30 moves with no capture, or by the repetition rules, the game is adjudicated. That is a result for training, not an official one. Before every move, ask two questions: what does my opponent attack, and does my move leave anything hanging?',
    vi: 'Trong bài này bạn chơi trọn ván với một đối thủ luyện tập. Ván cờ kết thúc khi chiếu bí, hết nước đi, hoặc bằng một kết quả luyện tập: sau 80 nước của bạn, sau 30 nước không ăn quân, hoặc theo luật lặp lại, ván cờ được phân xử. Đó là kết quả để luyện tập, không phải kết quả chính thức. Trước mỗi nước, hãy hỏi hai câu: đối phương đang tấn công gì, và nước của tôi có để quân nào bị bỏ ngỏ không?',
  },
  'b10l1-02.text': {
    en: 'Wanting to attack is good, but attacking does not mean you can ignore threats. In a position like this one, first look at what your opponent attacks. An attack of your own is worth playing only when nothing of yours can be taken for free.',
    vi: 'Muốn tấn công là tốt, nhưng tấn công không có nghĩa là được bỏ qua các mối đe dọa. Trong một thế cờ như thế này, trước hết hãy xem đối phương đang tấn công gì. Một đòn tấn công của bạn chỉ đáng đi khi không quân nào của bạn bị ăn không.',
  },
  'b10l2-01.text': {
    en: 'Now you play Black. The questions are the same: what does Red attack, and does my move leave anything hanging? Red moves first, so look at Red’s last move before you answer.',
    vi: 'Bây giờ bạn cầm quân Đen. Các câu hỏi vẫn như cũ: Đỏ đang tấn công gì, và nước của tôi có để quân nào bị bỏ ngỏ không? Đỏ đi trước, nên hãy xem nước vừa đi của Đỏ trước khi trả lời.',
  },
  'b10l3-01.text': {
    en: 'Being far ahead does not win the game by itself. Your opponent still has pieces and can fight back if you play carelessly. When you are far ahead, look for the mate: checks first, and count the General’s escape points.',
    vi: 'Hơn nhiều quân không tự nhiên thắng ván cờ. Đối phương vẫn còn quân và có thể phản công nếu bạn chơi cẩu thả. Khi hơn nhiều quân, hãy tìm nước chiếu bí: xem các nước chiếu trước, và đếm các điểm thoát của Tướng.',
  },
  'b10l4-01.text': {
    en: 'Looking back at a finished game shows where it turned. In this game Red put a Cannon where Black could take it, and Black did. A lost piece does not mean the game is lost: keep your pieces protected, bring the others into play, and wait for your opponent’s mistakes.',
    vi: 'Xem lại một ván đã chơi cho thấy ván cờ đã xoay chuyển ở đâu. Trong ván này Đỏ đặt Pháo vào chỗ Đen ăn được, và Đen đã ăn. Mất một quân không có nghĩa là thua ván: hãy giữ các quân được bảo vệ, đưa các quân khác vào cuộc, và chờ đối phương mắc sai lầm.',
  },
  'b10l4-03.prompt': {
    en: 'In this game you have just lost a Cannon. What is the best plan now?',
    vi: 'Trong ván này bạn vừa mất một quân Pháo. Kế hoạch tốt nhất bây giờ là gì?',
  },
  'b10l4-03.a.t': {
    en: 'Keep every piece protected, bring the others into play and look for your opponent’s mistakes.',
    vi: 'Giữ cho mọi quân được bảo vệ, đưa các quân khác vào cuộc và tìm sai lầm của đối phương.',
  },
  'b10l4-03.a': {
    en: 'Right: a lost piece does not lose the game by itself. Careful play keeps your chances, and a training partner makes mistakes too.',
    vi: 'Đúng: mất một quân không tự nhiên thua ván. Chơi cẩn thận giữ được cơ hội, và đối thủ luyện tập cũng mắc sai lầm.',
  },
  'b10l4-03.b.t': { en: 'The game is lost now, so the next moves do not matter.', vi: 'Ván cờ đã thua rồi, nên những nước tiếp theo không quan trọng.' },
  'b10l4-03.b': {
    en: 'Not so: one piece down is not a lost game. Your opponent still has to win it, and careless play would give the rest away.',
    vi: 'Không đúng: kém một quân chưa phải là thua. Đối phương vẫn phải đánh thắng, còn chơi cẩu thả thì sẽ mất nốt phần còn lại.',
  },
  'b10l4-03.c.t': {
    en: 'Attack at once with every piece to win the material back, whatever it leaves hanging.',
    vi: 'Tấn công ngay bằng mọi quân để gỡ lại quân, dù để quân nào bị bỏ ngỏ.',
  },
  'b10l4-03.c': {
    en: 'Attacking does not mean ignoring threats: leaving pieces hanging to win one back usually loses more.',
    vi: 'Tấn công không có nghĩa là bỏ qua các mối đe dọa: để quân bị bỏ ngỏ để gỡ lại một quân thường làm mất thêm.',
  },
  'b10-g1.p': {
    en: 'Play a whole game as Red against the training partner. Before every move ask what your opponent attacks and whether your move leaves anything hanging. The score counts your safety and your development, not the result.',
    vi: 'Hãy chơi trọn một ván với bên Đỏ trước đối thủ luyện tập. Trước mỗi nước, hãy hỏi đối phương đang tấn công gì và nước của bạn có để quân nào bị bỏ ngỏ không. Điểm số tính sự an toàn và việc ra quân của bạn, không tính kết quả.',
  },
  'b10-g2.p': {
    en: 'Play a whole game as Black against the training partner. Before every move ask what your opponent attacks and whether your move leaves anything hanging. The score counts your safety and your development, not the result.',
    vi: 'Hãy chơi trọn một ván với bên Đen trước đối thủ luyện tập. Trước mỗi nước, hãy hỏi đối phương đang tấn công gì và nước của bạn có để quân nào bị bỏ ngỏ không. Điểm số tính sự an toàn và việc ra quân của bạn, không tính kết quả.',
  },
  'b10-g3.p': {
    en: 'You are far ahead, but your opponent threatens something too. Finish the game with mate within six moves, and keep your pieces safe on the way.',
    vi: 'Bạn đang hơn rất nhiều quân, nhưng đối phương cũng đang đe dọa. Hãy kết thúc ván cờ bằng nước chiếu bí trong vòng sáu nước, và giữ an toàn cho các quân trên đường đi.',
  },
  'b10-g4.p': {
    en: 'Look back at this game. Find the move where material was lost, play a better move there, and say what went wrong.',
    vi: 'Hãy xem lại ván cờ này. Tìm nước đã làm mất quân, đi một nước tốt hơn ở đó, và cho biết điều gì đã sai.',
  },
  'b10-g4.tp': {
    en: 'Here a piece was put where the opponent could take it for free: an allowed loss.',
    vi: 'Ở đây một quân bị đặt vào chỗ đối phương ăn không được: để mất quân.',
  },

  // ---------- New course: i08 "Central Cannon plans as Red" (pilot lesson i08l3 + task i08-g1, S2.15) ----------
  'i08.title': {
    en: 'Central Cannon plans as Red',
    vi: 'Kế hoạch Pháo đầu khi cầm quân Đỏ',
  },
  'i08.desc': {
    en: 'Play the Central Cannon with a plan against Black’s main replies.',
    vi: 'Chơi Pháo đầu có kế hoạch trước các cách đáp chính của Đen.',
  },
  'i08l3.title': {
    en: 'Against other replies',
    vi: 'Đối phó các cách đáp khác',
  },
  'i08l3.e1': {
    en: 'Black answered your Central Cannon with the Same-direction Cannons (C8=5). Now Black’s Cannon aims at your central Soldier just as yours aims at Black’s. Before anything else, develop a Horse that guards your central Soldier: H2+3 or H8+7.',
    vi: 'Đen đáp Pháo đầu của bạn bằng Thuận pháo (P8-5). Giờ Pháo của Đen nhắm vào Tốt đầu của bạn, giống như Pháo của bạn nhắm vào Tốt đầu của Đen. Trước hết, hãy ra một con Mã bảo vệ Tốt đầu: M2.3 hoặc M8.7.',
  },
  'i08l3.e2': {
    en: 'Contrast: here Red grabbed at once with C5+4, giving check. Black simply answers C5+4 and takes your central Soldier back. Material is level again, your Cannon has used two moves, and none of your other pieces is developed.',
    vi: 'So sánh: ở đây Đỏ ăn ngay bằng P5.4, chiếu Tướng. Đen chỉ cần đáp P5.4 và ăn lại Tốt đầu của bạn. Quân số lại ngang nhau, Pháo của bạn đã mất hai nước, và chưa quân nào khác của bạn ra trận.',
  },
  'i08l3.l3.p': {
    en: 'Same-direction Cannons, move 3: your first Horse already guards the central Soldier. Bring a Chariot into play, then keep developing.',
    vi: 'Thuận pháo, nước thứ 3: con Mã đầu tiên của bạn đã bảo vệ Tốt đầu. Hãy đưa một Xe ra trận, rồi tiếp tục ra quân.',
  },
  'i08l3.l3.hint': {
    en: 'Both Cannons left the same file. Which Chariot can use that open file?',
    vi: 'Cả hai khẩu Pháo đã rời cùng một cột. Xe nào có thể dùng cột trống đó?',
  },
  'i08l3.l3.hint2': {
    en: 'One of your Horses is still at home. Bring it out.',
    vi: 'Một con Mã của bạn vẫn còn ở chỗ cũ. Hãy đưa nó ra.',
  },
  'i08l3.l3.c7': {
    en: 'Black develops the second Horse: H2+3.',
    vi: 'Đen ra con Mã thứ hai: M2.3.',
  },
  'i08l3.l3.i8': {
    en: 'Black lifts a Chariot instead: R9+1.',
    vi: 'Đen thay vào đó nâng Xe lên: X9.1.',
  },
  'i08l3.l3.done': {
    en: 'Your Chariot holds the open file, your central Soldier is guarded and nothing is loose. Keep bringing out the pieces still at home.',
    vi: 'Xe của bạn chiếm cột trống, Tốt đầu được bảo vệ và không quân nào bị bỏ ngỏ. Hãy tiếp tục đưa ra các quân còn ở chỗ cũ.',
  },
  'i08l3.l3.early': {
    en: 'A sound move that keeps everything safe. R1=2, taking the open file, was the most active choice.',
    vi: 'Một nước chắc chắn, giữ an toàn cho mọi quân. X1-2, chiếm cột trống, là lựa chọn tích cực nhất.',
  },
  'i08l3.l3.e6': {
    en: 'C5+4 takes a Soldier that Black’s Horse guards: the Horse takes your Cannon, a Cannon for a Soldier.',
    vi: 'P5.4 ăn một con Tốt có Mã của Đen bảo vệ: Mã ăn lại Pháo của bạn, mất một Pháo để lấy một Tốt.',
  },
  'i08l3.l3.purpose': {
    en: 'R1=2 puts the Chariot on the open file while your Horse guards the central Soldier.',
    vi: 'X1-2 đưa Xe lên cột trống trong khi Mã bảo vệ Tốt đầu.',
  },
  'i08l3.l3.key': {
    en: 'Black usually develops the other Horse (H2+3) or lifts a Chariot (R9+1).',
    vi: 'Đen thường ra con Mã còn lại (M2.3) hoặc nâng Xe (X9.1).',
  },
  'i08l3.l3.error': {
    en: 'That move left something loose or did not develop. Against the Same-direction Cannons keep your central Soldier guarded and bring pieces out.',
    vi: 'Nước đó để quân bị bỏ ngỏ hoặc không ra quân. Trước Thuận pháo, hãy giữ Tốt đầu được bảo vệ và đưa quân ra.',
  },
  'i08l3.l3.tempt': {
    en: 'C5+4 takes a guarded Soldier: Black’s Horse takes your Cannon back.',
    vi: 'P5.4 ăn một con Tốt được bảo vệ: Mã của Đen ăn lại Pháo của bạn.',
  },
  'i08l3.l4.p': {
    en: 'Black chose the Opposite-direction Cannons (C2=5). Guard your central Soldier with a developing move, then bring out a Chariot.',
    vi: 'Đen chọn Nghịch pháo (P2-5). Hãy bảo vệ Tốt đầu bằng một nước ra quân, rồi đưa một Xe ra.',
  },
  'i08l3.l4.hint': {
    en: 'Which Horse move guards your central Soldier?',
    vi: 'Nước Mã nào bảo vệ Tốt đầu của bạn?',
  },
  'i08l3.l4.hint2': {
    en: 'Your Horse left the corner. Which Chariot can now come out along the back rank?',
    vi: 'Mã của bạn đã rời góc. Xe nào giờ có thể ra theo hàng cuối?',
  },
  'i08l3.l4.c7': {
    en: 'Black develops a Horse: H2+3.',
    vi: 'Đen ra Mã: M2.3.',
  },
  'i08l3.l4.g7': {
    en: 'Black develops the other Horse first: H8+7.',
    vi: 'Đen ra con Mã bên kia trước: M8.7.',
  },
  'i08l3.l4.done': {
    en: 'Your Horse guards the central Soldier and your development goes on with nothing loose.',
    vi: 'Con Mã bảo vệ Tốt đầu và bạn tiếp tục ra quân mà không quân nào bị bỏ ngỏ.',
  },
  'i08l3.l4.early': {
    en: 'H8+7 also guards your central Soldier and develops a Horse.',
    vi: 'M8.7 cũng bảo vệ Tốt đầu và đưa một con Mã ra.',
  },
  'i08l3.l4.purpose': {
    en: 'Against the Opposite-direction Cannons a Horse guards your central Soldier first, and a Chariot follows.',
    vi: 'Trước Nghịch pháo, trước hết một con Mã bảo vệ Tốt đầu, rồi một Xe theo sau.',
  },
  'i08l3.l4.key': {
    en: 'Black also develops a Horse, most often H2+3.',
    vi: 'Đen cũng ra Mã, thường là M2.3.',
  },
  'i08l3.l4.error': {
    en: 'That move did not develop safely, or it left your central Soldier to Black’s Cannon. Guard it first.',
    vi: 'Nước đó không ra quân an toàn, hoặc bỏ Tốt đầu cho Pháo của Đen. Hãy bảo vệ nó trước.',
  },
  'i08l3.l4.tempt': {
    en: 'C5+4 takes a Soldier with check, but Black takes yours back with C5+4: material stays level and you have developed nothing.',
    vi: 'P5.4 ăn Tốt và chiếu, nhưng Đen ăn lại Tốt của bạn bằng P5.4: quân số vẫn ngang nhau và bạn chưa ra thêm quân nào.',
  },
  'i08l3.d5.p': {
    en: 'Same-direction Cannons: the two Chariots now face each other on the open file. Find a developing move that keeps everything safe.',
    vi: 'Thuận pháo: hai Xe giờ đối mặt nhau trên cột trống. Hãy tìm một nước ra quân mà vẫn giữ mọi quân an toàn.',
  },
  'i08l3.d5.hint': {
    en: 'What happens if Black trades Chariots on your back rank and your Horse has to take back?',
    vi: 'Điều gì xảy ra nếu Đen đổi Xe ở hàng cuối của bạn và Mã của bạn phải ăn lại?',
  },
  'i08l3.d5.a1': {
    en: 'R9+1 is a normal developing move, but here it leaves the Horse it guarded: Black’s Cannon jumps over yours and takes it (C2+7).',
    vi: 'X9.1 là một nước ra quân bình thường, nhưng ở đây nó bỏ con Mã mà nó đang bảo vệ: Pháo của Đen nhảy qua Pháo của bạn và ăn Mã (P2.7).',
  },
  'i08l3.d5.h9': {
    en: 'R2+9 trades Chariots first: after Black’s Horse takes back, Black’s central Soldier has lost its guard and your Cannon can win it.',
    vi: 'X2.9 đổi Xe trước: sau khi Mã Đen ăn lại, Tốt đầu của Đen mất quân bảo vệ và Pháo của bạn có thể ăn nó.',
  },
  'i08l3.d5.e6': {
    en: 'C5+4 takes a guarded Soldier: Black’s Horse takes your Cannon.',
    vi: 'P5.4 ăn một con Tốt được bảo vệ: Mã của Đen ăn Pháo của bạn.',
  },
  'i08l3.d5.purpose': {
    en: 'Black’s threat was to trade Chariots on your back rank and then take your central Soldier. Your move meets that threat.',
    vi: 'Đen dọa đổi Xe ở hàng cuối của bạn rồi ăn Tốt đầu. Nước của bạn đã hóa giải mối đe dọa đó.',
  },
  'i08l3.d5.key': {
    en: 'Black’s idea was R8+9: after your Horse takes back, C5+4 would win your central Soldier.',
    vi: 'Ý đồ của Đen là X8.9: sau khi Mã của bạn ăn lại, P5.4 sẽ ăn được Tốt đầu của bạn.',
  },
  'i08l3.d5.error': {
    en: 'Check Black’s threat first: R8+9, your Horse takes back, then C5+4 wins your central Soldier.',
    vi: 'Hãy xem mối đe dọa của Đen trước: X8.9, Mã của bạn ăn lại, rồi P5.4 ăn Tốt đầu của bạn.',
  },
  'i08l3.d5.tempt': {
    en: 'R9+1 develops, but the Horse it guarded is left alone: Black’s Cannon jumps over yours and takes it (C2+7).',
    vi: 'X9.1 có ra quân, nhưng con Mã nó đang bảo vệ bị bỏ lại: Pháo của Đen nhảy qua Pháo của bạn và ăn Mã (P2.7).',
  },
  'i08l3.l6.p': {
    en: 'Black answered C2=5 with E3+5. Look at Black’s central Soldier, then choose your move.',
    vi: 'Đen đáp P2-5 bằng T3.5. Hãy nhìn Tốt đầu của Đen, rồi chọn nước đi.',
  },
  'i08l3.l6.hint': {
    en: 'Which Black pieces guard the central Soldier now?',
    vi: 'Những quân Đen nào đang bảo vệ Tốt đầu?',
  },
  'i08l3.l6.e6': {
    en: 'C5+4 takes the central Soldier with check. The Elephant does not guard it, so Black cannot win it back.',
    vi: 'P5.4 ăn Tốt đầu và chiếu Tướng. Tượng không bảo vệ con Tốt, nên Đen không ăn lại được.',
  },
  'i08l3.l6.b9': {
    en: 'C8+7 takes the Horse; after the Chariot takes back, C5+4 still wins the central Soldier and you come out ahead.',
    vi: 'P8.7 ăn Mã; sau khi Xe ăn lại, P5.4 vẫn ăn được Tốt đầu và bạn được lợi.',
  },
  'i08l3.l6.b9done': {
    en: 'You took the Horse. If the Chariot takes back, your Central Cannon can still win Black’s unguarded central Soldier.',
    vi: 'Bạn đã ăn Mã. Nếu Xe ăn lại, Pháo đầu của bạn vẫn ăn được Tốt đầu không được bảo vệ của Đen.',
  },
  'i08l3.l6.e8': {
    en: 'Black blocks the check with an Advisor.',
    vi: 'Đen dùng Sĩ chặn nước chiếu.',
  },
  'i08l3.l6.done': {
    en: 'You won a Soldier and nothing of yours is loose. Keep developing the pieces still at home.',
    vi: 'Bạn đã ăn được một Tốt và không quân nào bị bỏ ngỏ. Hãy tiếp tục đưa ra các quân còn ở chỗ cũ.',
  },
  'i08l3.l6.other': {
    en: 'Playable, but here Black’s central Soldier was unguarded: C5+4 wins it.',
    vi: 'Đi được, nhưng ở đây Tốt đầu của Đen không được bảo vệ: P5.4 ăn được nó.',
  },
  'i08l3.l6.purpose': {
    en: 'When the central Soldier has no guard, the Central Cannon wins it. Always count the guards first.',
    vi: 'Khi Tốt đầu không có quân bảo vệ, Pháo đầu ăn được nó. Luôn đếm quân bảo vệ trước.',
  },
  'i08l3.l6.key': {
    en: 'Black must answer the check, usually by blocking with an Advisor.',
    vi: 'Đen phải đỡ nước chiếu, thường là chặn bằng Sĩ.',
  },
  'i08l3.l6.error': {
    en: 'That move gave something away. Black’s Elephant opening left the central Soldier unguarded: look for that first.',
    vi: 'Nước đó để mất quân. Cách lên Tượng của Đen bỏ Tốt đầu không được bảo vệ: hãy để ý điều đó trước.',
  },
  'i08l3.l6.tempt': {
    en: 'R9+1 leaves the Horse it guarded: Black’s Cannon jumps over yours and takes it (C2+7).',
    vi: 'X9.1 bỏ con Mã nó đang bảo vệ: Pháo của Đen nhảy qua Pháo của bạn và ăn Mã (P2.7).',
  },
  'i08l3.l7.p': {
    en: 'Your move as Red. Continue your development and keep every piece safe.',
    vi: 'Đến lượt Đỏ. Hãy tiếp tục ra quân và giữ an toàn cho mọi quân.',
  },
  'i08l3.l7.e6': {
    en: 'C5+4 takes a Soldier guarded by both Black Horses: your Cannon is lost for a Soldier. One attacker against two defenders does not win.',
    vi: 'P5.4 ăn một con Tốt được cả hai Mã Đen bảo vệ: bạn mất Pháo để lấy một Tốt. Một quân tấn công chống hai quân phòng thủ thì không thắng được.',
  },
  'i08l3.l7.h9': {
    en: 'Black brings a Chariot to the 8th file: R9=8.',
    vi: 'Đen đưa Xe sang cột 8: X9-8.',
  },
  'i08l3.l7.a8': {
    en: 'Black lifts the other Chariot: R1+1.',
    vi: 'Đen nâng Xe bên kia lên: X1.1.',
  },
  'i08l3.l7.done': {
    en: 'Your pieces come out behind the Central Cannon and nothing is loose. Keep developing the pieces still at home.',
    vi: 'Quân của bạn ra trận phía sau Pháo đầu và không quân nào bị bỏ ngỏ. Hãy tiếp tục đưa ra các quân còn ở chỗ cũ.',
  },
  'i08l3.l7.done1': {
    en: 'A sound move: your central Soldier stays guarded and nothing is loose.',
    vi: 'Một nước đi chắc chắn: Tốt đầu vẫn được bảo vệ và không quân nào bị bỏ ngỏ.',
  },
  'i08l3.l7.purpose': {
    en: 'You developed behind the Central Cannon instead of grabbing a Soldier that two Horses guard.',
    vi: 'Bạn đã ra quân phía sau Pháo đầu thay vì ăn một con Tốt có hai Mã bảo vệ.',
  },
  'i08l3.l7.key': {
    en: 'Black usually answers by bringing a Chariot out, for example R9=8.',
    vi: 'Đen thường đáp bằng cách ra Xe, ví dụ X9-8.',
  },
  'i08l3.l7.error': {
    en: 'That move lost material or did not develop. Count attackers and defenders before you capture.',
    vi: 'Nước đó mất quân hoặc không ra quân. Hãy đếm quân tấn công và quân phòng thủ trước khi ăn.',
  },
  'i08l3.l7.tempt': {
    en: 'C5+4 takes a Soldier that two Horses guard: you lose the Cannon for a Soldier.',
    vi: 'P5.4 ăn một con Tốt có hai Mã bảo vệ: bạn mất Pháo để lấy một Tốt.',
  },
  'i08l3.l4.noguard': {
    en: 'This develops, but your central Soldier stays unguarded: Black can take it with check (C5+4). Guard it with a Horse first, as the plan says.',
    vi: 'Nước này có ra quân, nhưng Tốt đầu vẫn không được bảo vệ: Đen có thể ăn nó và chiếu (P5.4). Theo kế hoạch, hãy dùng Mã bảo vệ nó trước.',
  },
  'i08.r.c87': {
    en: 'C8=7, the Five-Seven Cannons: the second Cannon moves to the 7th file, a standard set-up beside the Central Cannon.',
    vi: 'P8-7, Ngũ thất pháo: khẩu Pháo thứ hai sang cột 7, một thế trận chuẩn bên cạnh Pháo đầu.',
  },
  'i08.r.r26': {
    en: 'R2+6: the Chariot crosses the river and presses Black’s Soldier rank.',
    vi: 'X2.6: Xe qua hà và gây sức ép lên hàng Tốt của Đen.',
  },
  'i08.r.horse': {
    en: 'Develops a Horse toward the centre.',
    vi: 'Đưa một con Mã vào giữa.',
  },
  'i08.r.chariot': {
    en: 'Brings a Chariot into play.',
    vi: 'Đưa một Xe ra trận.',
  },
  'i08.r.soldier': {
    en: 'One step with the Soldier opens a road for a Horse.',
    vi: 'Tiến một bước Tốt mở đường cho Mã.',
  },
  'i08.r.elephant': {
    en: 'An Elephant to the centre: solid, it strengthens your defence.',
    vi: 'Lên Tượng giữa: vững chắc, củng cố phòng thủ.',
  },
  'i08.r.rib': {
    en: 'The Chariot moves to a file beside the palace, where it supports the centre.',
    vi: 'Xe sang cột cạnh cung, từ đó hỗ trợ trung lộ.',
  },
  'i08.r.capture': {
    en: 'This capture gives back more than it wins: count the recapture first.',
    vi: 'Nước ăn quân này mất lại nhiều hơn được: hãy tính nước ăn lại trước.',
  },
  'i08.r.trade': {
    en: 'An even trade at best: it does not help your development.',
    vi: 'Cùng lắm là đổi ngang: không giúp bạn ra quân.',
  },
  'i08.r.drop': {
    en: 'This leaves material for your opponent to win.',
    vi: 'Nước này để đối phương ăn được quân.',
  },
  'i08.r.edge': {
    en: 'A Horse on the edge reaches few points: bring Horses toward the centre.',
    vi: 'Mã ở biên đi được ít điểm: hãy đưa Mã vào giữa.',
  },
  'i08-g1.p': {
    en: 'Open with the Central Cannon and develop with a plan against whatever Black plays. Keep every piece safe. After the prepared moves, your partner only avoids losing material: it adds no pressure of its own.',
    vi: 'Khai cuộc bằng Pháo đầu và ra quân có kế hoạch trước mọi cách đáp của Đen. Giữ an toàn cho mọi quân. Sau các nước đã chuẩn bị, bạn tập chỉ tránh mất quân: nó không tự tạo thêm sức ép.',
  },
  'i08-g1.screen': {
    en: 'Black answers with the Screen Horses, starting with H8+7.',
    vi: 'Đen đáp bằng Bình phong mã, bắt đầu với M8.7.',
  },
  'i08-g1.same': {
    en: 'Black answers with the Same-direction Cannons: C8=5.',
    vi: 'Đen đáp bằng Thuận pháo: P8-5.',
  },
  'i08-g1.opposite': {
    en: 'Black answers with the Opposite-direction Cannons: C2=5.',
    vi: 'Đen đáp bằng Nghịch pháo: P2-5.',
  },
  'i08-g1.r.c25': {
    en: 'C2=5, the Central Cannon: it aims at Black’s central Soldier.',
    vi: 'P2-5, Pháo đầu: nhắm vào Tốt đầu của Đen.',
  },
  'i08-g1.r.c85': {
    en: 'C8=5 is the same Central Cannon from the other wing.',
    vi: 'P8-5 cũng là Pháo đầu, từ cánh bên kia.',
  },
  'i08-g1.r.other': {
    en: 'A playable opening, but this task practises the Central Cannon.',
    vi: 'Một cách khai cuộc đi được, nhưng bài này luyện Pháo đầu.',
  },

  // ---------- New course: i08 lessons i08l1, i08l2, i08l4 and check pool (S3.7.a) ----------
  'i08l1.title': {
    en: 'Why the Central Cannon?',
    vi: 'Vì sao chơi Pháo đầu?',
  },
  'i08l1-01.text': {
    en: 'Your Cannon uses your central Soldier as a screen to attack Black’s central Soldier. Black’s General stands behind it on the same file. Black spent a move guarding the Soldier with H8+7. Now you can bring out another piece.',
    vi: 'Pháo của bạn lấy Tốt đầu làm ngòi để đánh Tốt đầu của Đen. Tướng Đen đứng phía sau trên cùng cột. Đen đã dùng một nước M8.7 để giữ Tốt. Giờ bạn có thể ra thêm quân.',
  },
  'i08l1-02.text': {
    en: 'The Cannon occupies the point where your Elephants normally meet to protect each other. Your central Soldier is also unguarded. Bring out a Horse soon to guard it.',
    vi: 'Pháo chiếm điểm mà hai Tượng thường gặp nhau để bảo vệ lẫn nhau. Tốt đầu của bạn cũng chưa có quân giữ. Hãy sớm ra Mã để bảo vệ Tốt đầu.',
  },
  'i08l1-03.text': {
    en: 'You took the central Soldier with C5+4. Black’s Horse took back with H7+5, reaching the centre in the process. You gave up a Cannon for a Soldier. Count the guards before you capture.',
    vi: 'Bạn đi P5.4 ăn Tốt đầu. Đen đáp M7.5, vừa ăn lại Pháo vừa đưa Mã vào giữa bàn cờ. Bạn mất một Pháo chỉ để lấy một Tốt. Trước khi ăn, hãy đếm xem có bao nhiêu quân bảo vệ.',
  },
  'i08l1-04.p': {
    en: 'Tap every Black piece you can capture now.',
    vi: 'Chạm vào từng quân Đen mà bạn có thể ăn ngay.',
  },
  'i08l1-04.x': {
    en: 'Your Central Cannon can take the Soldier guarded by a Horse, and your other Cannon can jump over Black’s Cannon to take the Horse guarded by the neighbouring Chariot. Both captures allow Black to take back.',
    vi: 'Pháo đầu ăn được Tốt có Mã giữ, còn Pháo kia có thể nhảy qua Pháo Đen để ăn Mã có Xe bên cạnh giữ. Cả hai nước đều cho Đen ăn lại.',
  },
  'i08l1-05.p': {
    en: 'What happens if you play C5+4 now?',
    vi: 'Nếu bạn đi P5.4 lúc này thì sao?',
  },
  'i08l1-05.a.t': {
    en: 'Black’s Horse takes your Cannon for a Soldier.',
    vi: 'Mã Đen ăn lại, bạn mất Pháo đổi lấy Tốt.',
  },
  'i08l1-05.a': {
    en: 'Both Horses guard the Soldier. Black can take your Cannon with H3+5.',
    vi: 'Cả hai Mã đều giữ Tốt đầu. Đen có thể đi M3.5 ăn lại Pháo.',
  },
  'i08l1-05.b.t': {
    en: 'You win the central Soldier without losing a piece.',
    vi: 'Bạn ăn được Tốt đầu mà không mất quân.',
  },
  'i08l1-05.b': {
    en: 'Check where Black’s Horses can jump. Either can take your Cannon on the central file.',
    vi: 'Hãy xem hai Mã Đen có thể nhảy đến đâu. Mã nào cũng ăn lại được Pháo ở cột giữa.',
  },
  'i08l1-05.c.t': {
    en: 'Your Cannon gives check and starts a winning attack.',
    vi: 'Pháo của bạn chiếu Tướng và mở đợt tấn công thắng cờ.',
  },
  'i08l1-05.c': {
    en: 'There’s no screen between your Cannon and the General after the capture, so it isn’t check. Your Cannon is alone against two Horses.',
    vi: 'Ăn xong, giữa Pháo và Tướng không có ngòi nên Pháo không chiếu. Một mình Pháo phải đối mặt với hai Mã.',
  },
  'i08l1-06.p': {
    en: 'Can you win material here? Find the best move.',
    vi: 'Bạn có thể giành lợi thế về quân không? Hãy tìm nước hay nhất.',
  },
  'i08l1-06.r.e2e6': {
    en: 'Neither Horse can take your Cannon back.',
    vi: 'Cả hai Mã đều không thể ăn lại Pháo của bạn.',
  },
  'i08l1-06.hint': {
    en: 'Which Black pieces guard the central Soldier?',
    vi: 'Quân nào của Đen đang giữ Tốt đầu?',
  },
  'i08l1-06.purpose': {
    en: 'C5+4 wins the central Soldier. One Horse is on the edge and the other is still at home.',
    vi: 'P5.4 ăn hơn Tốt đầu. Một Mã Đen ở biên, Mã kia vẫn ở chỗ ban đầu.',
  },
  'i08l1-06.key': {
    en: 'Black can push P1+1, but you can keep developing with H8+9 a Soldier ahead.',
    vi: 'Đen có thể đẩy B1.1, bạn vẫn hơn một Tốt và có thể tiếp tục ra Mã bằng M8.9.',
  },
  'i08l1-06.error': {
    en: 'Look for a way to win a Soldier outright before making another move.',
    vi: 'Trước khi đi nước khác, hãy tìm cách ăn hơn một Tốt.',
  },
  'i08l1-06.tempt': {
    en: 'After C8+7, Black’s Chariot takes back with R1=2. You exchange a Cannon for a Horse.',
    vi: 'Sau P8.7, Đen dùng Xe ăn lại bằng X1-2. Bạn đổi Pháo lấy Mã.',
  },
  'i08.p.dev': {
    en: 'Red to move. Bring out a Horse or Chariot, or follow another sound opening plan without losing material.',
    vi: 'Đỏ đi. Hãy ra Mã, ra Xe hoặc chọn một kế hoạch khai cuộc hợp lý khác mà không để mất quân.',
  },
  'i08l1-07.hint': {
    en: 'Count the guards on Black’s central Soldier. Which of your pieces are still at home?',
    vi: 'Hãy đếm số quân giữ Tốt đầu của Đen. Bạn còn những quân nào chưa ra?',
  },
  'i08l1-07.purpose': {
    en: 'Both Black Horses guard the centre. You can use the time to develop, for example with R1=2.',
    vi: 'Cả hai Mã Đen đều giữ trung lộ. Bạn có thể tranh thủ ra quân, chẳng hạn bằng X1-2.',
  },
  'i08l1-07.key': {
    en: 'After R1=2, Black can play R9=8 and you can cross the river with R2+6.',
    vi: 'Sau X1-2, nếu Đen đi X9-8 thì bạn có thể đưa Xe qua sông bằng X2.6.',
  },
  'i08l1-07.error': {
    en: 'Look for a safe way to bring more pieces into play near the centre.',
    vi: 'Hãy tìm cách đưa thêm quân vào cuộc để hỗ trợ trung lộ mà vẫn giữ quân an toàn.',
  },
  'i08l1-07.tempt': {
    en: 'After C5+4, Black can play H3+5, taking your Cannon for a Soldier.',
    vi: 'Sau P5.4, Đen có thể đi M3.5 ăn lại Pháo, khiến bạn mất Pháo đổi lấy Tốt.',
  },
  'i08l1-08.p': {
    en: 'What do you think of C5+4 here?',
    vi: 'Bạn đánh giá thế nào về nước P5.4 ở đây?',
  },
  'i08l1-08.a.t': {
    en: 'Good. You win a Soldier because nothing guards it.',
    vi: 'Hay. Bạn ăn hơn một Tốt vì không quân nào giữ nó.',
  },
  'i08l1-08.a': {
    en: 'Both Horses are still at home. Neither can take back on the central file.',
    vi: 'Cả hai Mã Đen đều chưa ra nên không con nào ăn lại được ở cột giữa.',
  },
  'i08l1-08.b.t': {
    en: 'Bad. You should always finish developing before capturing.',
    vi: 'Dở. Lúc nào cũng phải ra quân xong mới được ăn.',
  },
  'i08l1-08.b': {
    en: 'Here you can win a Soldier and still bring out your other Horse next.',
    vi: 'Ở đây bạn có thể ăn hơn một Tốt rồi ra Mã còn lại ngay nước sau.',
  },
  'i08l1-08.c.t': {
    en: 'Good. One Cannon is enough to attack the General.',
    vi: 'Hay. Chỉ một Pháo là đủ để tấn công Tướng.',
  },
  'i08l1-08.c': {
    en: 'The move wins a Soldier, but the Cannon has no screen to check the General. You still need support.',
    vi: 'Nước này ăn hơn một Tốt, nhưng Pháo không có ngòi để chiếu Tướng. Bạn vẫn cần thêm quân hỗ trợ.',
  },
  'i08l2.title': {
    en: 'Against the Screen Horses',
    vi: 'Đối phó Bình phong mã',
  },
  'i08l2-01.text': {
    en: 'Black has formed the Screen Horses. Both Horses have moved inward to guard the central Soldier, so taking it costs you a Cannon. Bring out your Horses and Chariots to support the Cannon.',
    vi: 'Đen đã lập thế Bình phong mã. Hai Mã cùng hướng vào trong, cùng bảo vệ Tốt đầu nên ăn Tốt này sẽ mất Pháo. Hãy ra Mã và Xe để hỗ trợ Pháo.',
  },
  'i08l2-02.text': {
    en: 'Black brought out the other Horse first and has now pushed a Soldier. The order changed, but your two Horses already guard the centre. Slide your right Chariot onto the file your Cannon left.',
    vi: 'Đen ra Mã bên kia trước và vừa đẩy Tốt. Dù thứ tự nước đi thay đổi, hai Mã của bạn đã giữ trung lộ. Hãy bình Xe phải sang cột Pháo đã rời.',
  },
  'i08l2-03.p': {
    en: 'Bring a Chariot onto the file your Cannon left, then develop the other Horse.',
    vi: 'Đưa Xe sang cột Pháo đã rời, rồi ra Mã còn lại.',
  },
  'i08.r.hangs': {
    en: 'This leaves a piece where Black can take it.',
    vi: 'Nước này để Đen ăn được một quân của bạn.',
  },
  'i08l2-03.hint': {
    en: 'Which Chariot can use the space your Cannon cleared?',
    vi: 'Xe nào có thể tận dụng khoảng trống Pháo để lại?',
  },
  'i08l2-03.early': {
    en: 'That’s sound too. The plan here was to play R1=2 and then bring out your second Horse.',
    vi: 'Nước này cũng chắc chắn. Kế hoạch ở đây là đi X1-2 rồi ra Mã thứ hai.',
  },
  'i08l2-03.b9c7': {
    en: 'Black completes the Screen Horses with H2+3.',
    vi: 'Đen đi M2.3, lập thế Bình phong mã.',
  },
  'i08.r.r24': {
    en: 'R2+4 puts your Chariot on your side of the river to guard the rank. This is the riverbank Chariot.',
    vi: 'X2.4 đưa Xe lên bờ sông bên bạn để giữ hàng ngang. Đây là thế Xe tuần hà.',
  },
  'i08.r.loses': {
    en: 'You lose more than you gain here.',
    vi: 'Nước này khiến bạn mất nhiều hơn được.',
  },
  'i08l2-03.hint2': {
    en: 'Which Horse is still at home and can help guard your central Soldier?',
    vi: 'Mã nào chưa ra mà có thể giúp giữ Tốt đầu?',
  },
  'i08l2-03.done': {
    en: 'Your Chariot has room to advance and both Horses guard your central Soldier.',
    vi: 'Xe đã có đường tiến và cả hai Mã đều bảo vệ Tốt đầu của bạn.',
  },
  'i08l2-03.g6g5': {
    en: 'Black pushes a Soldier with P7+1.',
    vi: 'Đen đẩy Tốt bằng B7.1.',
  },
  'i08.r.later': {
    en: 'Nothing falls immediately, but with accurate play Black can win at least a Soldier a few moves later.',
    vi: 'Bạn chưa mất quân ngay, nhưng nếu đi chính xác, Đen có thể ăn hơn ít nhất một Tốt sau vài nước.',
  },
  'i08l2-03.purpose': {
    en: 'R1=2 gives your Chariot a clear path forward while the left Chariot still guards your Horse.',
    vi: 'X1-2 mở đường tiến cho Xe phải trong khi Xe trái vẫn giữ Mã.',
  },
  'i08l2-03.key': {
    en: 'Whether Black plays H2+3 or P7+1, H8+7 adds a second guard to your central Soldier.',
    vi: 'Dù Đen đi M2.3 hay B7.1, bạn vẫn có thể đi M8.7 để thêm một quân giữ Tốt đầu.',
  },
  'i08l2-03.error': {
    en: 'Check what Black can take and how much your move helps your pieces develop.',
    vi: 'Hãy xem Đen có thể ăn quân nào và nước bạn chọn giúp ra quân đến đâu.',
  },
  'i08l2-03.tempt': {
    en: 'R9+1 leaves your left Horse unguarded. Black’s Cannon jumps over yours to take it with C2+7.',
    vi: 'X9.1 khiến Mã trái mất quân bảo vệ. Pháo Đen nhảy qua Pháo của bạn, đi P2.7 ăn Mã.',
  },
  'i08l2-04.p': {
    en: 'Lift your second Chariot, then move it across to a file with room to advance.',
    vi: 'Nâng Xe thứ hai lên rồi bình sang một cột có đường tiến.',
  },
  'i08l2-04.hint': {
    en: 'Look along the file of your left Cannon. How can the Chariot avoid Black’s Cannon there?',
    vi: 'Nhìn dọc cột Pháo trái của bạn. Làm sao để Xe tránh được Pháo Đen trên cột đó?',
  },
  'i08l2-04.c9e7': {
    en: 'Black brings an Elephant to the centre with E3+5.',
    vi: 'Đen đi T3.5 đưa Tượng vào giữa.',
  },
  'i08.r.file': {
    en: 'Your Chariot moves across from the second rank to a file where it can advance.',
    vi: 'Xe ở hàng thứ hai bình sang cột có đường tiến.',
  },
  'i08l2-04.hint2': {
    en: 'Look for a clear path forward on either side of the central file.',
    vi: 'Hãy tìm đường tiến ở hai cột sát bên cột giữa.',
  },
  'i08l2-04.done': {
    en: 'Both Chariots now have room to advance, and both Horses still guard the centre.',
    vi: 'Cả hai Xe đã có đường tiến, hai Mã vẫn giữ trung lộ.',
  },
  'i08l2-04.f9e8': {
    en: 'Black strengthens the palace with A6+5.',
    vi: 'Đen đi S6.5 để củng cố cung Tướng.',
  },
  'i08l2-04.early': {
    en: 'That lift is sound too. The plan was to lift one step and then move across.',
    vi: 'Nâng Xe như vậy cũng chắc chắn. Kế hoạch là nâng Xe một bước rồi bình sang cột khác.',
  },
  'i08l2-04.purpose': {
    en: 'R9+1 lets your Chariot move across without stepping into the Cannon’s line on your back rank.',
    vi: 'X9.1 giúp Xe chuyển cột mà tránh được đòn Pháo ở hàng cuối bên bạn.',
  },
  'i08l2-04.key': {
    en: 'After E3+5 or A6+5, you can still play R9=6 or R9=4 to give the Chariot room.',
    vi: 'Sau T3.5 hoặc S6.5, bạn vẫn có thể đi X9-6 hoặc X9-4 để Xe có đường tiến.',
  },
  'i08l2-04.error': {
    en: 'Check Black’s reply before committing a piece. Your second Chariot needs a safe route out.',
    vi: 'Trước khi đi, hãy tính xem Đen sẽ đáp thế nào. Xe thứ hai cần một đường ra an toàn.',
  },
  'i08l2-04.tempt': {
    en: 'After R9=8, Black’s Cannon uses yours as a screen and takes the Chariot with C2+7.',
    vi: 'Sau X9-8, Pháo Đen lấy Pháo của bạn làm ngòi, đi P2.7 ăn Xe.',
  },
  'i08l2-05.p': {
    en: 'Find a safe way to develop or win material.',
    vi: 'Hãy tìm cách ra quân an toàn hoặc ăn hơn quân.',
  },
  'i08l2-05.r.b0a2': {
    en: 'Your Cannon occupies the usual point for the Horse, so H8+9 brings it out on the edge.',
    vi: 'Pháo đã chiếm chỗ Mã thường đến nên bạn đi M8.9 đưa Mã ra biên.',
  },
  'i08.r.wins': {
    en: 'This capture safely wins a Soldier too.',
    vi: 'Nước này cũng ăn hơn một Tốt mà vẫn an toàn.',
  },
  'i08l2-05.hint': {
    en: 'Where can your left Horse go with a Cannon in its usual place?',
    vi: 'Pháo đã chiếm chỗ Mã trái thường đến. Mã còn có thể đi đâu?',
  },
  'i08l2-05.purpose': {
    en: 'With the Five-Seven Cannons, H8+9 develops the Horse on the edge. You can also lift the left Chariot or win a Soldier with R2=3.',
    vi: 'Trong thế Ngũ thất pháo, M8.9 đưa Mã ra biên. Bạn cũng có thể nâng Xe trái hoặc đi X2-3 ăn hơn một Tốt.',
  },
  'i08l2-05.key': {
    en: 'After H8+9, if Black plays C2=1, your Chariot can still take a Soldier with R2=3.',
    vi: 'Sau M8.9, nếu Đen đi P2-1 thì Xe của bạn vẫn có thể đi X2-3 ăn Tốt.',
  },
  'i08l2-05.error': {
    en: 'Check which moves improve your position and what Black can take in return.',
    vi: 'Hãy xem nước nào cải thiện thế cờ của bạn và Đen có thể ăn lại quân gì.',
  },
  'i08l2-05.tempt': {
    en: 'After C5+4, Black can play H3+5, taking your Cannon for a Soldier.',
    vi: 'Sau P5.4, Đen có thể đi M3.5 ăn lại Pháo, khiến bạn mất Pháo đổi lấy Tốt.',
  },
  'i08l2-05.r.c3c4': {
    en: 'P7+1 challenges Black’s Soldier on the riverbank. If it takes yours, your Cannon on file 7 can take the Horse behind it with C7+5.',
    vi: 'B7.1 đưa Tốt lên đối đầu với Tốt Đen bên kia sông. Nếu Tốt Đen ăn Tốt của bạn, Pháo ở cột 7 có thể đi P7.5 ăn Mã phía sau.',
  },
  'i08l2-05.r.h6i6': {
    en: 'With R2=1 your Chariot safely takes the edge Soldier.',
    vi: 'X2-1 cho Xe ăn Tốt biên an toàn.',
  },
  'i08l2-06.p': {
    en: 'Develop the wing where your Horse and Chariot are still at home.',
    vi: 'Hãy ra quân ở cánh còn cả Mã và Xe chưa ra.',
  },
  'i08l2-06.hint': {
    en: 'Which Horse can join the defence of your central Soldier?',
    vi: 'Mã nào có thể tiếp sức bảo vệ Tốt đầu?',
  },
  'i08l2-06.early': {
    en: 'That works too. The plan was to bring out the right Horse and then the Chariot beside it.',
    vi: 'Nước này cũng tốt. Kế hoạch là ra Mã phải rồi đưa Xe bên cạnh ra trận.',
  },
  'i08l2-06.i9h9': {
    en: 'Black moves a Chariot across with R9=8.',
    vi: 'Đen bình Xe bằng X9-8.',
  },
  'i08l2-06.hint2': {
    en: 'Which file did your Horse just clear for the Chariot?',
    vi: 'Mã vừa nhường cột nào cho Xe?',
  },
  'i08l2-06.done': {
    en: 'Both Horses guard your centre, and your right Chariot has a clear path forward.',
    vi: 'Hai Mã giữ trung lộ, Xe phải đã có đường tiến.',
  },
  'i08l2-06.c6c5': {
    en: 'Black advances a Soldier with P3+1.',
    vi: 'Đen tiến Tốt bằng B3.1.',
  },
  'i08l2-06.purpose': {
    en: 'H2+3 adds a second guard to your central Soldier and clears the way for R1=2.',
    vi: 'M2.3 thêm một quân giữ Tốt đầu và mở đường cho X1-2.',
  },
  'i08l2-06.key': {
    en: 'After either R9=8 or P3+1, you can still play R1=2 to activate the Chariot.',
    vi: 'Dù Đen đi X9-8 hay B3.1, bạn vẫn có thể ra Xe bằng X1-2.',
  },
  'i08l2-06.error': {
    en: 'Look for a safe way to develop on the right and check Black’s captures before you move.',
    vi: 'Hãy tìm đường ra quân an toàn bên phải và xem Đen có thể ăn gì trước khi bạn đi.',
  },
  'i08l2-06.tempt': {
    en: 'After R9=8, Black’s Cannon uses yours as a screen and takes the Chariot with C2+7.',
    vi: 'Sau X9-8, Pháo Đen lấy Pháo của bạn làm ngòi, đi P2.7 ăn Xe.',
  },
  'i08l2-07.hint': {
    en: 'Which Chariot still needs a way out? Check the Cannons on that side.',
    vi: 'Xe nào vẫn chưa có đường ra? Hãy để ý hai Pháo bên cánh đó.',
  },
  'i08l2-07.purpose': {
    en: 'You can lift your left Chariot or advance the one already on file 2.',
    vi: 'Bạn có thể nâng Xe trái hoặc tiến Xe ở cột 2.',
  },
  'i08l2-07.key': {
    en: 'After R9+1, if Black plays P1+1, you can slide the lifted Chariot across with R9=6.',
    vi: 'Sau X9.1, nếu Đen đi B1.1 thì bạn có thể bình Xe vừa nhấc lên bằng X9-6.',
  },
  'i08l2-07.error': {
    en: 'Before moving, check what Black’s Cannons and Horses cover.',
    vi: 'Trước khi đi, hãy xem Pháo và Mã Đen khống chế những điểm nào.',
  },
  'i08l2-07.tempt': {
    en: 'After R9=8, Black’s Cannon uses yours as a screen and takes the Chariot with C2+7.',
    vi: 'Sau X9-8, Pháo Đen lấy Pháo của bạn làm ngòi, đi P2.7 ăn Xe.',
  },
  'i08l4.title': {
    en: 'Where the plan leads',
    vi: 'Sau khai cuộc, đi đâu tiếp?',
  },
  'i08l4-01.text': {
    en: 'Count the pieces fighting for Black’s central Soldier. Your Cannon attacks it alone, while two Horses defend it. Bring more pieces into play before you attack.',
    vi: 'Hãy đếm số quân đang tranh chấp Tốt đầu của Đen. Chỉ có một Pháo của bạn tấn công, trong khi hai Mã Đen cùng bảo vệ. Hãy đưa thêm quân ra trước khi tấn công.',
  },
  'i08l4-02.text': {
    en: 'Once both Horses are out, find a file where your Chariot can advance. Give a Horse room, too. Here P7+1 has cleared the way for your left Horse to jump toward the centre. Keep your central Soldier guarded as you go.',
    vi: 'Khi đã ra cả hai Mã, hãy tìm cột có đường tiến cho Xe. Mã cũng cần đường đi. Ở đây B7.1 đã mở đường cho Mã trái nhảy vào trong. Khi điều quân, nhớ giữ Tốt đầu.',
  },
  'i08l4-03.p': {
    en: 'Which move fits your plan by freeing a Horse?',
    vi: 'Nước nào giúp bạn mở đường cho Mã theo kế hoạch?',
  },
  'i08l4-03.a': {
    en: 'P7+1 clears the point in front of your left Horse so it can jump forward.',
    vi: 'B7.1 dọn trống điểm ngay trước Mã trái để Mã có thể nhảy lên.',
  },
  'i08l4-03.b': {
    en: 'Your Cannon attacks alone. Black can take it with H3+5.',
    vi: 'Pháo của bạn tấn công đơn độc. Đen có thể đi M3.5 ăn Pháo.',
  },
  'i08l4-03.c': {
    en: 'After R9=8, Black’s Cannon uses yours as a screen and takes the Chariot with C2+7.',
    vi: 'Sau X9-8, Pháo Đen lấy Pháo của bạn làm ngòi, đi P2.7 ăn Xe.',
  },
  'i08l4-04.p': {
    en: 'Which move gives your Chariot room to advance safely?',
    vi: 'Nước nào mở đường tiến an toàn cho Xe?',
  },
  'i08l4-04.a': {
    en: 'R9=6 brings your Chariot to a file with a clear path ahead.',
    vi: 'X9-6 đưa Xe sang cột có đường tiến thông thoáng.',
  },
  'i08l4-04.b': {
    en: 'Your Cannon attacks alone. Black can take it with H3+5.',
    vi: 'Pháo của bạn tấn công đơn độc. Đen có thể đi M3.5 ăn Pháo.',
  },
  'i08l4-04.c': {
    en: 'On file 8 your own Cannon gives Black a screen. C2+6 takes your Chariot.',
    vi: 'Ở cột 8, chính Pháo của bạn làm ngòi cho Pháo Đen đi P2.6 ăn Xe.',
  },
  'i08l4-05.p': {
    en: 'Give the Chariot on your second rank room to advance safely.',
    vi: 'Hãy tìm đường tiến an toàn cho Xe ở hàng thứ hai bên bạn.',
  },
  'i08l4-05.hint': {
    en: 'Look past the first open point. Which files have several clear points ahead?',
    vi: 'Hãy nhìn xa hơn điểm trống đầu tiên. Cột nào còn nhiều điểm trống liên tiếp phía trước?',
  },
  'i08l4-05.purpose': {
    en: 'R9=6 and R9=4 both give the Chariot room beside the central file.',
    vi: 'Cả X9-6 và X9-4 đều đưa Xe đến cột sát trung lộ có đường tiến rộng.',
  },
  'i08l4-05.key': {
    en: 'After R9=6, if Black plays P1+1, you can bring your other Chariot to the river bank with R2+4.',
    vi: 'Sau X9-6, nếu Đen đi B1.1 thì bạn có thể đưa Xe còn lại lên bờ sông bằng X2.4.',
  },
  'i08l4-05.error': {
    en: 'Find a path for the lifted Chariot and check which points Black covers.',
    vi: 'Hãy tìm đường cho Xe vừa nâng lên và xem Đen khống chế những điểm nào.',
  },
  'i08l4-05.tempt': {
    en: 'On file 8 your own Cannon gives Black a screen. C2+6 takes your Chariot.',
    vi: 'Ở cột 8, chính Pháo của bạn làm ngòi cho Pháo Đen đi P2.6 ăn Xe.',
  },
  'i08l4-06.p': {
    en: 'Give one of your Horses more room without losing material.',
    vi: 'Hãy mở đường cho một Mã mà không để mất quân.',
  },
  'i08l4-06.hint': {
    en: 'Compare the Soldiers in front of your Horses. Which one can step forward safely?',
    vi: 'So sánh hai Tốt đứng trước hai Mã. Tốt nào có thể tiến lên an toàn?',
  },
  'i08l4-06.purpose': {
    en: 'P7+1 clears the point ahead of your left Horse so it can jump toward the centre.',
    vi: 'B7.1 giải phóng chân Mã trái để Mã có thể nhảy vào trong.',
  },
  'i08l4-06.key': {
    en: 'After P7+1, if Black plays P1+1, the Horse you just freed can jump forward with H7+6.',
    vi: 'Sau B7.1, nếu Đen đi B1.1 thì Mã vừa được mở đường có thể nhảy lên bằng M7.6.',
  },
  'i08l4-06.error': {
    en: 'Check what Black can take right away. A Soldier that frees a Horse can itself be taken on Black’s next move.',
    vi: 'Hãy xem Đen có thể ăn ngay quân nào. Tốt tiến lên mở đường cho Mã có thể bị Đen ăn ngay nước sau.',
  },
  'i08l4-06.tempt': {
    en: 'After C5+4, Black can play H3+5, taking your Cannon for a Soldier.',
    vi: 'Sau P5.4, Đen có thể đi M3.5 ăn lại Pháo, khiến bạn mất Pháo đổi lấy Tốt.',
  },
  'i08l4-07.p': {
    en: 'Give the Chariot on your second rank room to advance, then free a Horse safely.',
    vi: 'Hãy tìm đường tiến cho Xe ở hàng thứ hai bên bạn, rồi mở đường cho một Mã mà không mất quân.',
  },
  'i08l4-07.hint': {
    en: 'Look for a clear path forward on either side of the central file.',
    vi: 'Hãy tìm đường tiến ở hai cột sát bên cột giữa.',
  },
  'i08l4-07.c9e7': {
    en: 'Black brings an Elephant to the centre with E3+5.',
    vi: 'Đen đi T3.5 đưa Tượng vào giữa.',
  },
  'i08l4-07.hint2': {
    en: 'Compare the Soldiers in front of your Horses. Which one can step forward safely?',
    vi: 'So sánh hai Tốt đứng trước hai Mã. Tốt nào có thể tiến lên an toàn?',
  },
  'i08l4-07.done': {
    en: 'Your Chariot has a clear file and your left Horse can now jump forward.',
    vi: 'Xe đã có cột thoáng và Mã trái đã có thể nhảy lên.',
  },
  'i08l4-07.h7h5': {
    en: 'Black advances a Cannon with C8+2.',
    vi: 'Đen tiến Pháo bằng P8.2.',
  },
  'i08l4-07.early': {
    en: 'File 4 works too. The plan here was to take file 6 and then free the left Horse.',
    vi: 'Cột 4 cũng tốt. Kế hoạch ở đây là đưa Xe sang cột 6 rồi mở đường cho Mã trái.',
  },
  'i08l4-07.purpose': {
    en: 'R9=6 gives the Chariot room, then P7+1 clears the way for the Horse.',
    vi: 'X9-6 mở đường tiến cho Xe, rồi B7.1 giải phóng chân Mã.',
  },
  'i08l4-07.key': {
    en: 'After E3+5 or C8+2, you can still free the left Horse with P7+1.',
    vi: 'Dù Đen đi T3.5 hay P8.2, bạn vẫn có thể đi B7.1 mở đường cho Mã trái.',
  },
  'i08l4-07.error': {
    en: 'Check Black’s captures before you improve the position of your Chariot or Horse.',
    vi: 'Trước khi tìm chỗ tốt hơn cho Xe hoặc Mã, hãy xem Đen có thể ăn quân gì.',
  },
  'i08l4-07.tempt': {
    en: 'On file 8 your own Cannon gives Black a screen. C2+6 takes your Chariot.',
    vi: 'Ở cột 8, chính Pháo của bạn làm ngòi cho Pháo Đen đi P2.6 ăn Xe.',
  },
  'i08l4-08.p': {
    en: 'Red to move. Choose a safe move.',
    vi: 'Đỏ đi. Hãy chọn một nước an toàn.',
  },
  'i08l4-08.r.d1h1': {
    en: 'R6=2 puts your other Chariot behind the one under attack to guard it.',
    vi: 'X6-2 đưa Xe còn lại ra sau Xe đang bị tấn công để bảo vệ nó.',
  },
  'i08.r.safe': {
    en: 'You keep the attacked Chariot and the rest of your pieces safe.',
    vi: 'Bạn giữ an toàn cho cả Xe đang bị tấn công lẫn các quân khác.',
  },
  'i08l4-08.r.h4h9': {
    en: 'R2+5 lets you exchange Chariots.',
    vi: 'X2.5 cho phép bạn đổi Xe với Đen.',
  },
  'i08l4-08.r.h4h2': {
    en: 'R2-2 lets Black exchange Chariots and take your edge Soldier with C9+4, but your Cannon wins a Soldier back.',
    vi: 'X2/2 để Đen đổi Xe rồi đi P9.4 ăn Tốt biên, nhưng Pháo của bạn sẽ ăn lại một Tốt.',
  },
  'i08l4-08.purpose': {
    en: 'Black’s Cannon moved aside, opening a line between the Chariots. You can move your Chariot, guard it or exchange it.',
    vi: 'Pháo Đen vừa bình sang bên, để hai Xe đối mặt nhau. Bạn có thể dời Xe, bảo vệ Xe hoặc đổi Xe.',
  },
  'i08l4-08.key': {
    en: 'After R6=2, if Black takes with R8+5, your other Chariot takes back with R2+3.',
    vi: 'Sau X6-2, nếu Đen đi X8.5 ăn Xe thì Xe còn lại của bạn ăn lại bằng X2.3.',
  },
  'i08l4-08.error': {
    en: 'Check the newly opened file and make sure your reply costs you no material.',
    vi: 'Hãy nhìn lại cột vừa mở và chọn cách đáp không để mất quân.',
  },
  'i08l4-08.tempt': {
    en: 'P7+1 frees your Horse but leaves your Chariot under attack. Black can take it with R8+5.',
    vi: 'B7.1 mở đường cho Mã nhưng bỏ mặc Xe đang bị tấn công. Đen có thể đi X8.5 ăn Xe.',
  },
  'i08-c01.p': {
    en: 'Is C5+4 a good move here, and why?',
    vi: 'P5.4 có phải là nước hay ở đây không? Vì sao?',
  },
  'i08-c01.a.t': {
    en: 'No. Black’s Horse can take the Cannon back.',
    vi: 'Không. Mã Đen có thể ăn lại Pháo.',
  },
  'i08-c01.a': {
    en: 'H3+5 answers the check and costs you a Cannon for a Soldier.',
    vi: 'M3.5 vừa giải chiếu vừa ăn Pháo, khiến bạn mất Pháo đổi lấy Tốt.',
  },
  'i08-c01.b.t': {
    en: 'Yes. You can take the Soldier for free.',
    vi: 'Có. Bạn ăn được Tốt mà không mất quân.',
  },
  'i08-c01.b': {
    en: 'Black’s Horse on file 3 guards the Soldier and can take back.',
    vi: 'Mã ở cột 3 của Đen giữ Tốt đầu và có thể ăn lại.',
  },
  'i08-c01.c.t': {
    en: 'Yes. The check starts a winning attack.',
    vi: 'Có. Nước chiếu mở đợt tấn công thắng cờ.',
  },
  'i08-c01.c': {
    en: 'The Elephant gives your Cannon a screen, but Black can end the check by taking your Cannon.',
    vi: 'Tượng làm ngòi cho Pháo chiếu, nhưng Đen có thể ăn ngay Pháo để giải chiếu.',
  },
  'i08-c01.d.t': {
    en: 'No. You should always finish developing before capturing.',
    vi: 'Không. Phải luôn ra quân xong mới được ăn.',
  },
  'i08-c01.d': {
    en: 'You’re right to say no, but you don’t have to finish developing before taking an unguarded Soldier. Here Black’s Horse on file 3 guards it.',
    vi: 'Bạn chọn “Không” là đúng, nhưng không cần ra quân xong mới được ăn một Tốt không có quân giữ. Ở đây Mã ở cột 3 của Đen giữ Tốt này.',
  },
  'i08-c02.purpose': {
    en: 'Your Soldier has advanced, but both Horses are still at home. H8+7 brings one out to guard the centre.',
    vi: 'Bạn đã tiến Tốt nhưng cả hai Mã vẫn chưa ra. M8.7 đưa một Mã ra giữ trung lộ.',
  },
  'i08-c02.key': {
    en: 'After H8+7, if Black plays P1+1, you can lift a Chariot with R9+1.',
    vi: 'Sau M8.7, nếu Đen đi B1.1 thì bạn có thể nâng Xe bằng X9.1.',
  },
  'i08-c02.error': {
    en: 'Look for a safe way to bring more pieces into play near the centre.',
    vi: 'Hãy tìm cách đưa thêm quân vào cuộc để hỗ trợ trung lộ mà vẫn giữ quân an toàn.',
  },
  'i08-c02.tempt': {
    en: 'After C5+4, Black can play H3+5, taking your Cannon for a Soldier.',
    vi: 'Sau P5.4, Đen có thể đi M3.5 ăn lại Pháo, khiến bạn mất Pháo đổi lấy Tốt.',
  },
  'i08-c03.p': {
    en: 'Would you play C5+4 now? Why or why not?',
    vi: 'Bạn có đi P5.4 ngay lúc này không? Vì sao?',
  },
  'i08-c03.a.t': {
    en: 'Yes. Neither Horse can take my Cannon in return.',
    vi: 'Có. Không Mã nào ăn lại được Pháo của tôi.',
  },
  'i08-c03.a': {
    en: 'One Black Horse is on the edge and the other is still at home. Neither can take back, so C5+4 wins a Soldier.',
    vi: 'Đen có một Mã ở biên, còn Mã kia chưa ra. Không con nào ăn lại được nên P5.4 ăn hơn một Tốt.',
  },
  'i08-c03.b.t': {
    en: 'No. I always have to develop all my pieces first.',
    vi: 'Không. Tôi luôn phải ra hết quân trước khi ăn.',
  },
  'i08-c03.b': {
    en: 'You can take the Soldier now and keep developing. If Black checks with C8=5, E7+5 blocks the check and brings out an Elephant.',
    vi: 'Bạn có thể ăn Tốt rồi tiếp tục ra quân. Nếu Đen đi P8-5 chiếu, bạn đi T7.5 vừa đỡ chiếu vừa lên Tượng.',
  },
  'i08-c03.c.t': {
    en: 'Yes. My Cannon can attack the General on its own.',
    vi: 'Có. Một mình Pháo của tôi cũng đủ đánh Tướng.',
  },
  'i08-c03.c': {
    en: 'C5+4 wins a Soldier, but your Cannon has no screen to check the General. It needs help to start an attack.',
    vi: 'P5.4 ăn hơn một Tốt, nhưng Pháo không có ngòi để chiếu Tướng. Muốn tấn công, bạn cần thêm quân hỗ trợ.',
  },
  'i08.p.best': {
    en: 'Red to move. Play the best move.',
    vi: 'Đỏ đi. Hãy đi nước hay nhất.',
  },
  'i08-c04.r.e2e6': {
    en: 'Neither Horse can take your Cannon back.',
    vi: 'Cả hai Mã đều không thể ăn lại Pháo của bạn.',
  },
  'i08-c04.purpose': {
    en: 'Both Horses are still at home, so C5+4 wins the central Soldier.',
    vi: 'Cả hai Mã Đen đều chưa ra nên P5.4 ăn hơn Tốt đầu.',
  },
  'i08-c04.key': {
    en: 'If Black plays C8=9, you can play E3+1 and stay a Soldier ahead.',
    vi: 'Nếu Đen đi P8-9, bạn có thể đi T3.1 và vẫn hơn một Tốt.',
  },
  'i08-c04.error': {
    en: 'Look for a way to win a Soldier outright before making another move.',
    vi: 'Trước khi đi nước khác, hãy tìm cách ăn hơn một Tốt.',
  },
  'i08-c04.tempt': {
    en: 'After H2+3, Black can push P5+1. With the neighbouring Soldier as a screen, Black’s Cannon guards the central Soldier along the rank, so you can no longer take it for free.',
    vi: 'Sau M2.3, Đen có thể đi B5.1. Pháo Đen lấy Tốt bên cạnh làm ngòi để giữ Tốt đầu theo hàng ngang, nên nếu bạn ăn Tốt đầu thì Đen có thể ăn lại Pháo.',
  },
  'i08-c05.g9e7': {
    en: 'Black plays E7+5 to bring an Elephant to the centre.',
    vi: 'Đen đi T7.5 đưa Tượng vào giữa.',
  },
  'i08-c05.done': {
    en: 'Both Horses guard the centre and your left Chariot is out.',
    vi: 'Hai Mã giữ trung lộ và Xe trái đã ra quân.',
  },
  'i08-c05.c9e7': {
    en: 'Black brings an Elephant to the centre with E3+5.',
    vi: 'Đen đi T3.5 đưa Tượng vào giữa.',
  },
  'i08-c05.early': {
    en: 'That’s sound too. The plan was to develop the left Horse and lift the Chariot beside it.',
    vi: 'Nước này cũng chắc chắn. Kế hoạch là ra Mã trái rồi nâng Xe bên cạnh lên.',
  },
  'i08-c05.purpose': {
    en: 'H8+7 reinforces the centre and gets your Horse out before the Chariot moves.',
    vi: 'M8.7 củng cố trung lộ và đưa Mã ra trước khi Xe đi.',
  },
  'i08-c05.key': {
    en: 'After E7+5 or E3+5, R9+1 brings your Chariot out safely.',
    vi: 'Sau T7.5 hoặc T3.5, bạn vẫn có thể ra Xe an toàn bằng X9.1.',
  },
  'i08-c05.error': {
    en: 'Check what Black can take and how much your move helps your pieces develop.',
    vi: 'Hãy xem Đen có thể ăn quân nào và nước bạn chọn giúp ra quân đến đâu.',
  },
  'i08-c05.tempt': {
    en: 'After C5+4, Black can play H3+5, taking your Cannon for a Soldier.',
    vi: 'Sau P5.4, Đen có thể đi M3.5 ăn lại Pháo, khiến bạn mất Pháo đổi lấy Tốt.',
  },
  'i08-c06.b9c7': {
    en: 'Black completes the Screen Horses with H2+3.',
    vi: 'Đen đi M2.3, lập thế Bình phong mã.',
  },
  'i08-c06.done': {
    en: 'Your Horses guard the centre and you’ve continued developing safely.',
    vi: 'Hai Mã giữ trung lộ và bạn đã tiếp tục ra quân an toàn.',
  },
  'i08-c06.g6g5': {
    en: 'Black pushes a Soldier with P7+1.',
    vi: 'Đen đẩy Tốt bằng B7.1.',
  },
  'i08-c06.early': {
    en: 'That’s a sound choice. The plan was to bring out the right Horse before moving a Chariot.',
    vi: 'Đó cũng là một nước chắc chắn. Kế hoạch là ra Mã phải trước khi đi Xe.',
  },
  'i08-c06.purpose': {
    en: 'H2+3 adds a second guard to your central Soldier and clears the way for R1=2.',
    vi: 'M2.3 thêm một quân giữ Tốt đầu và mở đường cho X1-2.',
  },
  'i08-c06.key': {
    en: 'After H2+3 or P7+1 by Black, you can put your Chariot on file 2 with R1=2.',
    vi: 'Dù Đen đi M2.3 hay B7.1, bạn vẫn có thể đưa Xe sang cột 2 bằng X1-2.',
  },
  'i08-c06.error': {
    en: 'Check what Black can take and how much your move helps your pieces develop.',
    vi: 'Hãy xem Đen có thể ăn quân nào và nước bạn chọn giúp ra quân đến đâu.',
  },
  'i08-c06.tempt': {
    en: 'After R9=8, Black’s Cannon uses yours as a screen and takes the Chariot with C2+7.',
    vi: 'Sau X9-8, Pháo Đen lấy Pháo của bạn làm ngòi, đi P2.7 ăn Xe.',
  },
  'i08-c07.purpose': {
    en: 'Black’s Cannon blocks your right Chariot, and Black’s Chariot guards it. You can lift your left Chariot one or two steps or advance a Soldier to free your left Horse.',
    vi: 'Pháo Đen chặn Xe phải của bạn và có Xe Đen bảo vệ. Bạn có thể nâng Xe trái một hoặc hai bước, hoặc tiến Tốt mở đường cho Mã trái.',
  },
  'i08-c07.key': {
    en: 'After R9+1, if Black plays P1+1, your Chariot can move across with R9=6.',
    vi: 'Sau X9.1, nếu Đen đi B1.1, bạn có thể đưa Xe vừa nâng sang cột 6 bằng X9-6.',
  },
  'i08-c07.error': {
    en: 'Before you move or capture, count the pieces guarding each target.',
    vi: 'Trước khi đi hay ăn quân, hãy đếm xem mỗi quân bị nhắm tới có bao nhiêu quân giữ.',
  },
  'i08-c07.tempt': {
    en: 'R2+3 takes a Cannon, but Black’s Chariot takes back with R8+6. You give up a Chariot for a Cannon.',
    vi: 'X2.3 ăn Pháo, nhưng Xe Đen đi X8.6 ăn lại. Bạn mất Xe đổi lấy Pháo.',
  },
  'i08-c08.r.b0a2': {
    en: 'Your Cannon occupies the usual point for the Horse, so H8+9 brings it out on the edge.',
    vi: 'Pháo đã chiếm chỗ Mã thường đến nên bạn đi M8.9 đưa Mã ra biên.',
  },
  'i08-c08.purpose': {
    en: 'H8+9 brings out the last Horse and clears file 8 for your Chariot.',
    vi: 'M8.9 đưa Mã còn lại ra biên và nhường cột 8 cho Xe.',
  },
  'i08-c08.key': {
    en: 'After P7+1 by Black, R9=8 is safe because your Cannon is no longer on file 8 to act as a screen.',
    vi: 'Nếu Đen đi B7.1, bạn có thể đi X9-8 an toàn vì Pháo của bạn đã rời cột 8, không còn làm ngòi cho Pháo Đen.',
  },
  'i08-c08.error': {
    en: 'Look for a route out for your left Horse before moving a Chariot or capturing.',
    vi: 'Hãy tìm đường ra cho Mã trái trước khi đi Xe hoặc ăn quân.',
  },
  'i08-c08.tempt': {
    en: 'After C5+4, Black can play H3+5, taking your Cannon for a Soldier.',
    vi: 'Sau P5.4, Đen có thể đi M3.5 ăn lại Pháo, khiến bạn mất Pháo đổi lấy Tốt.',
  },
  'i08-c08.r.c3c4': {
    en: 'P7+1 challenges Black’s Soldier on the riverbank. If it takes yours, your Cannon on file 7 can take the Horse behind it with C7+5.',
    vi: 'B7.1 đưa Tốt lên đối đầu với Tốt Đen bên kia sông. Nếu Tốt Đen ăn Tốt của bạn, Pháo ở cột 7 có thể đi P7.5 ăn Mã phía sau.',
  },
  'i08-c09.h9g7': {
    en: 'Black develops the other Horse with H8+7.',
    vi: 'Đen ra Mã còn lại bằng M8.7.',
  },
  'i08-c09.done': {
    en: 'Your Chariot holds the open file and both Horses protect your central Soldier.',
    vi: 'Xe chiếm cột trống và cả hai Mã cùng bảo vệ Tốt đầu.',
  },
  'i08-c09.a9a8': {
    en: 'Black lifts a Chariot with R1+1.',
    vi: 'Đen nâng Xe bằng X1.1.',
  },
  'i08-c09.early': {
    en: 'That works too. The plan was to take the open file with R1=2 and then develop the left Horse.',
    vi: 'Nước này cũng tốt. Kế hoạch là đi X1-2 chiếm cột trống rồi ra Mã trái.',
  },
  'i08-c09.purpose': {
    en: 'Both Cannons have left the same file. R1=2 puts your Chariot there while your Horse guards the central Soldier.',
    vi: 'Hai Pháo đã rời cùng một cột. X1-2 đưa Xe sang cột đó trong khi Mã vẫn giữ Tốt đầu.',
  },
  'i08-c09.key': {
    en: 'After H8+7 or R1+1 by Black, H8+7 brings your second Horse into play safely.',
    vi: 'Dù Đen đi M8.7 hay X1.1, bạn vẫn có thể ra Mã thứ hai an toàn bằng M8.7.',
  },
  'i08-c09.error': {
    en: 'Check what Black can take and how much your move helps your pieces develop.',
    vi: 'Hãy xem Đen có thể ăn quân nào và nước bạn chọn giúp ra quân đến đâu.',
  },
  'i08-c09.tempt': {
    en: 'After C5+4, Black can play H3+5, taking your Cannon for a Soldier.',
    vi: 'Sau P5.4, Đen có thể đi M3.5 ăn lại Pháo, khiến bạn mất Pháo đổi lấy Tốt.',
  },
  'i08-c10.early': {
    en: 'That’s a sound choice. The plan was to bring out the right Horse before moving a Chariot.',
    vi: 'Đó cũng là một nước chắc chắn. Kế hoạch là ra Mã phải trước khi đi Xe.',
  },
  'i08-c10.a9b9': {
    en: 'Black moves a Chariot across with R1=2.',
    vi: 'Đen bình Xe bằng X1-2.',
  },
  'i08-c10.done': {
    en: 'Your Horses guard the centre and you’ve continued developing safely.',
    vi: 'Hai Mã giữ trung lộ và bạn đã tiếp tục ra quân an toàn.',
  },
  'i08-c10.i9h9': {
    en: 'Black moves a Chariot across with R9=8.',
    vi: 'Đen bình Xe bằng X9-8.',
  },
  'i08-c10.purpose': {
    en: 'H2+3 adds a second guard to your central Soldier and clears the way for R1=2.',
    vi: 'M2.3 thêm một quân giữ Tốt đầu và mở đường cho X1-2.',
  },
  'i08-c10.key': {
    en: 'After either R9=8 or R1=2 by Black, you can still play R1=2 to activate your Chariot.',
    vi: 'Dù Đen đi X9-8 hay X1-2, bạn vẫn có thể ra Xe bằng X1-2.',
  },
  'i08-c10.error': {
    en: 'Check what Black can take and how much your move helps your pieces develop.',
    vi: 'Hãy xem Đen có thể ăn quân nào và nước bạn chọn giúp ra quân đến đâu.',
  },
  'i08-c10.tempt': {
    en: 'After C5+4, Black can play H3+5, taking your Cannon for a Soldier.',
    vi: 'Sau P5.4, Đen có thể đi M3.5 ăn lại Pháo, khiến bạn mất Pháo đổi lấy Tốt.',
  },
  'i08-c11.purpose': {
    en: 'Black’s Cannon has advanced down file 2 and uses your Cannon as a screen to attack your Horse on the back rank. H8+7 brings that Horse out of the line of fire and guards the centre.',
    vi: 'Pháo Đen đã tiến sâu ở cột 2, lấy Pháo của bạn làm ngòi để nhắm vào Mã ở hàng cuối. M8.7 vừa đưa Mã ra khỏi tầm Pháo vừa giữ trung lộ.',
  },
  'i08-c11.key': {
    en: 'After H8+7, if Black also plays H8+7, your right Chariot can cross the river with R2+6.',
    vi: 'Sau M8.7, nếu Đen cũng đi M8.7, bạn có thể đưa Xe phải qua sông bằng X2.6.',
  },
  'i08-c11.error': {
    en: 'Before moving a piece that guards another, see what Black’s advanced Cannon attacks.',
    vi: 'Trước khi dời quân đang bảo vệ quân khác, hãy xem Pháo Đen đã tiến sâu đang nhắm vào quân nào.',
  },
  'i08-c11.tempt': {
    en: 'R9+1 leaves your Horse on the back rank unguarded. Black’s Cannon jumps over yours and takes the Horse with C2+3.',
    vi: 'Sau X9.1, Mã ở hàng cuối không còn quân giữ. Pháo Đen nhảy qua Pháo của bạn, đi P2.3 ăn Mã.',
  },
  'i08-c12.purpose': {
    en: 'Black’s Cannon has moved to the centre, so R9=8 brings your left Chariot out safely.',
    vi: 'Pháo Đen đã vào giữa nên X9-8 đưa Xe trái ra an toàn.',
  },
  'i08-c12.key': {
    en: 'After R9=8, if Black plays P7+1, your other Chariot can cross the river with R2+6.',
    vi: 'Sau X9-8, nếu Đen đi B7.1 thì Xe còn lại có thể qua sông bằng X2.6.',
  },
  'i08-c12.error': {
    en: 'Before moving, check what Black’s Cannons and Horses cover.',
    vi: 'Trước khi đi, hãy xem Pháo và Mã Đen khống chế những điểm nào.',
  },
  'i08-c12.tempt': {
    en: 'R2+7 takes a Cannon, but Black’s central Cannon jumps over a Horse to take your Chariot with C5=8.',
    vi: 'X2.7 ăn Pháo, nhưng Pháo đầu của Đen nhảy qua Mã, đi P5-8 ăn lại Xe.',
  },
  'i08-c13.p': {
    en: 'Red to move. Which of these moves is best?',
    vi: 'Đỏ đi. Trong các nước sau, nước nào hay nhất?',
  },
  'i08-c13.a': {
    en: 'C8=7 sets up the Five-Seven Cannons and opens file 8 for your left Chariot.',
    vi: 'P8-7 tạo thế Ngũ thất pháo và mở cột 8 cho Xe trái.',
  },
  'i08-c13.b': {
    en: 'Your Cannon attacks alone. Black can take it with H3+5.',
    vi: 'Pháo của bạn tấn công đơn độc. Đen có thể đi M3.5 ăn Pháo.',
  },
  'i08-c13.c': {
    en: 'After R9=8, your own Cannon on file 8 serves as a screen. Black’s Cannon takes your Chariot with C2+7.',
    vi: 'Sau X9-8, chính Pháo của bạn ở cột 8 làm ngòi cho Pháo Đen đi P2.7 ăn Xe.',
  },
  'i08-c14.p': {
    en: 'Red to move. Which of these moves is best?',
    vi: 'Đỏ đi. Trong các nước sau, nước nào hay nhất?',
  },
  'i08-c14.a': {
    en: 'R9=6 puts your Chariot on a file with a clear path ahead. No Black piece can take it there.',
    vi: 'X9-6 đưa Xe sang cột có đường tiến thông thoáng. Không quân Đen nào ăn được Xe ở đó.',
  },
  'i08-c14.b': {
    en: 'Your Cannon attacks alone. Black can take it with H3+5.',
    vi: 'Pháo của bạn tấn công đơn độc. Đen có thể đi M3.5 ăn Pháo.',
  },
  'i08-c14.c': {
    en: 'R9=4 puts your Chariot on the same file as Black’s Chariot, which takes yours with R6+7.',
    vi: 'X9-4 đưa Xe của bạn sang cùng cột với Xe Đen. Xe Đen đi X6.7 ăn Xe của bạn.',
  },
  'i08.p.horse': {
    en: 'Red to move. Give one of your Horses more room without losing material.',
    vi: 'Đỏ đi. Hãy mở đường cho một Mã mà không để mất quân.',
  },
  'i08-c15.purpose': {
    en: 'P3+1 clears the point in front of your right Horse so it can jump toward the centre.',
    vi: 'B3.1 dọn trống điểm ngay trước Mã phải để Mã có thể nhảy vào trung lộ.',
  },
  'i08-c15.key': {
    en: 'After P3+1, if Black plays P1+1, your Horse now has room to jump forward with H3+4.',
    vi: 'Sau B3.1, nếu Đen đi B1.1, Mã vừa được mở đường có thể nhảy lên bằng M3.4.',
  },
  'i08-c15.error': {
    en: 'Compare the two Soldiers in front of your Horses. Which one could Black take if it advanced?',
    vi: 'Hãy so sánh hai Tốt trước hai Mã của bạn. Tốt nào tiến lên sẽ bị Đen ăn?',
  },
  'i08-c15.tempt': {
    en: 'P7+1 frees the other Horse but loses the Soldier. Black’s Soldier on the riverbank takes it with P3+1.',
    vi: 'B7.1 mở đường cho Mã kia nhưng mất Tốt. Tốt Đen bên kia sông đi B3.1 ăn Tốt vừa lên.',
  },
  'i08.p.char': {
    en: 'Red to move. Give the Chariot on your second rank room to advance without losing material.',
    vi: 'Đỏ đi. Hãy tìm đường tiến cho Xe ở hàng thứ hai bên bạn mà không để mất quân.',
  },
  'i08.done.other': {
    en: 'That’s a sound choice too.',
    vi: 'Đó cũng là một nước hay.',
  },
  'i08-c16.purpose': {
    en: 'R9=6 and R9=4 both give the Chariot room beside the central file.',
    vi: 'Cả X9-6 và X9-4 đều đưa Xe đến cột sát trung lộ có đường tiến rộng.',
  },
  'i08-c16.key': {
    en: 'After R9=6, if Black plays P1+1, you can bring out your other Chariot with R1=2.',
    vi: 'Sau X9-6, nếu Đen đi B1.1 thì bạn có thể ra Xe còn lại bằng X1-2.',
  },
  'i08-c16.error': {
    en: 'Find a path for the lifted Chariot and check which points Black covers.',
    vi: 'Hãy tìm đường cho Xe vừa nâng lên và xem Đen khống chế những điểm nào.',
  },
  'i08-c16.tempt': {
    en: 'After C5+4, Black can play H3+5, taking your Cannon for a Soldier.',
    vi: 'Sau P5.4, Đen có thể đi M3.5 ăn lại Pháo, khiến bạn mất Pháo đổi lấy Tốt.',
  },

  // ---------- New course: i09 "Screen Horses as Black" (S3.7.b; lessons, task i09-g1 and check pool i09-check) ----------
  'i09.title': {
    en: 'Screen Horses defence plans as Black',
    vi: 'Kế hoạch phòng thủ Bình phong mã khi cầm quân Đen',
  },
  'i09.desc': {
    en: 'Meet the Central Cannon with the Screen Horses and look for chances to strike back.',
    vi: 'Dùng Bình phong mã đối phó Pháo đầu và tìm cơ hội phản công.',
  },
  'i09l1.title': {
    en: 'Why the Screen Horses?',
    vi: 'Vì sao dùng Bình phong mã?',
  },
  'i09l1-01.text': {
    en: 'Develop both Horses toward the centre to form the Screen Horses. Each guards your central Soldier and the point between your Advisors, just in front of your General. If Red takes the Soldier, either Horse can take the Cannon.',
    vi: 'Ra cả hai Mã hướng vào trung lộ để lập thế Bình phong mã. Mỗi Mã đều giữ Tốt đầu và điểm giữa hai Sĩ ngay trước mặt Tướng. Nếu Pháo Đỏ ăn Tốt đầu, Mã nào cũng có thể ăn lại Pháo.',
  },
  'i09l1-02.text': {
    en: 'At first, your Soldiers on files 3 and 7 block the Horses behind them. Here P7+1 clears the point in front of one Horse. That Horse can now jump toward the river.',
    vi: 'Ban đầu, Tốt lộ 3 và lộ 7 cản chân hai Mã phía sau. Ở đây, B7.1 mở đường cho Mã lộ 7. Mã này giờ có thể nhảy lên bờ sông.',
  },
  'i09l1-03.p': {
    en: 'Red just took your central Soldier. Tap every piece of yours that can take the Cannon.',
    vi: 'Đỏ vừa ăn Tốt đầu của bạn. Hãy chạm vào tất cả các quân của bạn có thể ăn Pháo Đỏ.',
  },
  'i09l1-03.x': {
    en: 'Both Horses can take the Cannon. Neither is blocked.',
    vi: 'Cả hai Mã đều ăn được Pháo vì không con nào bị cản chân.',
  },
  'i09l1-04.p': {
    en: 'What do your two Horses do here?',
    vi: 'Hai Mã của bạn có tác dụng gì ở đây?',
  },
  'i09l1-04.a.t': {
    en: 'Both guard the centre and can advance later.',
    vi: 'Cả hai cùng giữ trung lộ và sau này có thể tiến lên.',
  },
  'i09l1-04.a': {
    en: 'Either Horse can take a Cannon that takes your central Soldier. Later one can advance while the other keeps guard.',
    vi: 'Nếu Pháo Đỏ ăn Tốt đầu, Mã nào cũng ăn lại được. Sau này một Mã có thể tiến lên trong khi Mã kia vẫn giữ Tốt.',
  },
  'i09l1-04.b.t': {
    en: 'They help you wait because Black cannot attack here.',
    vi: 'Hai Mã giúp bạn chờ thời vì Đen không thể tấn công.',
  },
  'i09l1-04.b': {
    en: 'A Soldier step can free a Horse to advance and attack.',
    vi: 'Bạn có thể tiến Tốt mở đường cho Mã lên tấn công.',
  },
  'i09l1-04.c.t': {
    en: 'They guard the centre and must stay there all game.',
    vi: 'Hai Mã giữ trung lộ nên phải đứng yên suốt ván.',
  },
  'i09l1-04.c': {
    en: 'One Horse can still guard the central Soldier when the other moves.',
    vi: 'Khi một Mã đi nơi khác, Mã kia vẫn có thể giữ Tốt đầu.',
  },
  'i09l1-05.p': {
    en: 'Complete the Screen Horses safely.',
    vi: 'Hãy hoàn thành thế Bình phong mã mà không mất quân.',
  },
  'i09.r.trade': {
    en: 'This capture doesn’t accomplish the task.',
    vi: 'Nước ăn quân này chưa đạt mục tiêu của bài.',
  },
  'i09.r.hangs': {
    en: 'Red can take one of your pieces at once.',
    vi: 'Đỏ có thể ăn ngay một quân của bạn.',
  },
  'i09.r.edge': {
    en: 'The Horse is safe on the edge, but the task calls for a Horse that guards the centre.',
    vi: 'Mã biên an toàn nhưng bài này yêu cầu ra Mã giữ trung lộ.',
  },
  'i09.r.horse': {
    en: 'Your Horse leaves its starting point safely.',
    vi: 'Mã của bạn đã ra trận an toàn.',
  },
  'i09l1-05.hint': {
    en: 'Where can the other Horse join in guarding your central Soldier?',
    vi: 'Mã còn lại có thể đến đâu để cùng giữ Tốt đầu?',
  },
  'i09l1-05.purpose': {
    en: 'Both Horses now guard your central Soldier.',
    vi: 'Giờ cả hai Mã cùng giữ Tốt đầu.',
  },
  'i09l1-05.key': {
    en: 'If Red plays C5=3, you can play P7+1. If Red takes the Soldier with C3+3, your Horse can reach the riverbank with H7+6.',
    vi: 'Nếu Đỏ đi P5-3, bạn có thể đáp B7.1. Nếu Đỏ đi P3.3 ăn Tốt, bạn có thể đưa Mã lên sát sông bằng M7.6.',
  },
  'i09l1-05.error': {
    en: 'Check both the Horse’s destination and the line of Red’s Cannon.',
    vi: 'Hãy xem cả điểm đến của Mã lẫn đường ăn của Pháo Đỏ.',
  },
  'i09l1-05.tempt': {
    en: 'After R1=2, Red can take your Chariot with C8+7.',
    vi: 'Sau X1-2, Đỏ có thể đi P8.7 ăn Xe của bạn.',
  },
  'i09l1-06.p': {
    en: 'Bring out a Horse or Chariot without losing material.',
    vi: 'Hãy ra Mã hoặc Xe mà không mất quân.',
  },
  'i09l1-06.hint': {
    en: 'What can Red’s central Cannon take now?',
    vi: 'Pháo đầu của Đỏ đang nhắm ăn quân nào?',
  },
  'i09l1-06.purpose': {
    en: 'Your new Horse covers the central Soldier that the edge Horse cannot reach.',
    vi: 'Mã vừa ra giữ Tốt đầu, quân mà Mã biên không bảo vệ được.',
  },
  'i09l1-06.key': {
    en: 'After Red’s E3+1 you can play P1+1. Your Horse still guards the centre.',
    vi: 'Nếu Đỏ đi T3.1, bạn có thể đáp B1.1. Mã vẫn giữ trung lộ.',
  },
  'i09l1-06.error': {
    en: 'Check whether Red can gain material after your move.',
    vi: 'Hãy xem sau nước của bạn, Đỏ có thể ăn hơn quân không.',
  },
  'i09l1-06.tempt': {
    en: 'R9=8 leaves your central Soldier open to C5+4.',
    vi: 'Sau X9-8, Đỏ có thể đi P5.4 ăn Tốt đầu của bạn.',
  },
  'i09l1-07.p': {
    en: 'Which move is best here?',
    vi: 'Ở đây nước nào tốt nhất?',
  },
  'i09l1-07.a': {
    en: 'H8+7 guards the central Soldier and brings a Horse into play.',
    vi: 'M8.7 vừa ra Mã vừa giữ Tốt đầu.',
  },
  'i09l1-07.b': {
    en: 'Red takes your central Soldier with C5+4. For example, if you play A4+5, Red can take another Soldier with C5=9.',
    vi: 'Đỏ đi P5.4 ăn Tốt đầu của bạn. Chẳng hạn, nếu bạn đi S4.5, Đỏ có thể đi P5-9 ăn thêm một Tốt.',
  },
  'i09l1-07.c': {
    en: 'Lifting the Chariot does nothing to guard the central Soldier. Red takes it with C5+4.',
    vi: 'Nhấc Xe không giúp giữ Tốt đầu. Đỏ đi P5.4 ăn Tốt.',
  },
  'i09l2.title': {
    en: 'Developing the rest',
    vi: 'Triển khai các quân còn lại',
  },
  'i09l2-01.text': {
    en: 'R9=8 brings your Chariot out of the corner. From behind your Cannon it guards the Cannon along file 8. Once the Cannon moves aside, the Chariot has a clear path forward.',
    vi: 'X9-8 đưa Xe ra khỏi góc. Từ phía sau, Xe bảo vệ Pháo trên lộ 8. Khi Pháo bình sang lộ khác, Xe có đường tiến thẳng.',
  },
  'i09l2-02.text': {
    en: 'Here E7+5 brings an Elephant to the centre. The two Elephants now guard each other. Red also has one more piece to get past on the central file.',
    vi: 'Ở đây, T7.5 đưa Tượng lên trung lộ. Hai Tượng giờ bảo vệ lẫn nhau. Đỏ cũng phải vượt qua thêm một quân trên lộ giữa.',
  },
  'i09l2-03.p': {
    en: 'Bring out a Chariot without losing anything.',
    vi: 'Hãy ra Xe mà không mất quân.',
  },
  'i09.r.chariot': {
    en: 'Your Chariot leaves the corner safely.',
    vi: 'Xe của bạn ra khỏi góc an toàn.',
  },
  'i09l2-03.hint': {
    en: 'Which Chariot still needs to guard a Horse at home?',
    vi: 'Xe nào còn phải giữ Mã ở vị trí ban đầu?',
  },
  'i09l2-03.c3c4': {
    en: 'Red plays P7+1. Advance your file-3 or file-7 Soldier without losing anything.',
    vi: 'Đỏ đi B7.1. Hãy tiến Tốt lộ 3 hoặc 7 mà không mất quân.',
  },
  'i09.r.step': {
    en: 'Advancing the Soldier clears the way for a Horse to move forward from that file.',
    vi: 'Tiến Tốt mở đường cho Mã từ lộ này tiến lên.',
  },
  'i09l2-03.hint2': {
    en: 'Which Soldier could Red take as soon as it steps forward?',
    vi: 'Tốt nào vừa tiến lên là Đỏ có thể ăn ngay?',
  },
  'i09l2-03.done': {
    en: 'You brought out a Chariot and advanced a Soldier without losing anything.',
    vi: 'Bạn đã ra Xe và tiến Tốt mà không mất quân.',
  },
  'i09l2-03.g3g4': {
    en: 'Red plays P3+1. Advance your file-3 or file-7 Soldier without losing anything.',
    vi: 'Đỏ đi B3.1. Hãy tiến Tốt lộ 3 hoặc 7 mà không mất quân.',
  },
  'i09l2-03.early': {
    en: 'That lift works too. The main plan puts the Chariot behind the Cannon before a Soldier advances.',
    vi: 'Nhấc Xe như vậy cũng được. Theo phương án chính, Xe ra sau Pháo rồi bạn tiến Tốt.',
  },
  'i09l2-03.purpose': {
    en: 'You develop a Chariot while keeping the other one near your Horse.',
    vi: 'Bạn ra một Xe và để Xe kia ở gần Mã.',
  },
  'i09l2-03.key': {
    en: 'If Red takes the Horse with C8+7 after R9=8, you can take the Cannon with R1=2.',
    vi: 'Sau X9-8, nếu Đỏ đi P8.7 ăn Mã, bạn có thể đáp X1-2 ăn lại Pháo.',
  },
  'i09l2-03.error': {
    en: 'Check what Red can take when you move a Chariot or Soldier.',
    vi: 'Hãy xem Đỏ có thể ăn gì khi bạn đi Xe hoặc Tốt.',
  },
  'i09l2-03.tempt': {
    en: 'After R1+1, your Chariot no longer guards the Horse. Red takes it with C8+7.',
    vi: 'Sau X1.1, Xe không còn giữ Mã. Đỏ đi P8.7 ăn Mã.',
  },
  'i09l2-04.p': {
    en: 'Connect your Elephants in the centre without losing anything.',
    vi: 'Hãy lên Tượng giữa để hai Tượng bảo vệ nhau mà không mất quân.',
  },
  'i09.r.elephant': {
    en: 'Your Elephant strengthens the centre and the two Elephants guard each other.',
    vi: 'Tượng lên củng cố trung lộ, hai Tượng bảo vệ nhau.',
  },
  'i09l2-04.hint': {
    en: 'Where can one Elephant land within reach of the other?',
    vi: 'Một Tượng có thể đến điểm nào trong tầm bảo vệ của Tượng kia?',
  },
  'i09l2-04.a1d1': {
    en: 'Red swings the Chariot from file 9 to file 6. Bring out your second Chariot without losing anything.',
    vi: 'Đỏ bình Xe từ lộ 9 sang lộ 6. Hãy ra Xe thứ hai mà không mất quân.',
  },
  'i09l2-04.hint2': {
    en: 'Which points near the corner lie in Red’s Cannon line?',
    vi: 'Điểm nào gần góc nằm trên đường ăn của Pháo Đỏ?',
  },
  'i09.done.other': {
    en: 'That is a sound choice too.',
    vi: 'Đó cũng là một lựa chọn tốt.',
  },
  'i09l2-04.done': {
    en: 'Your Elephants support each other and both Chariots are in play.',
    vi: 'Hai Tượng bảo vệ nhau và cả hai Xe đã ra trận.',
  },
  'i09l2-04.a1f1': {
    en: 'Red swings the Chariot from file 9 to file 4. Bring out your second Chariot without losing anything.',
    vi: 'Đỏ bình Xe từ lộ 9 sang lộ 4. Hãy ra Xe thứ hai mà không mất quân.',
  },
  'i09l2-04.early': {
    en: 'The other Elephant works too. The main line then brings out the second Chariot.',
    vi: 'Lên Tượng bên kia cũng được. Trong phương án chính, tiếp theo bạn ra Xe thứ hai.',
  },
  'i09l2-04.purpose': {
    en: 'The Elephant adds a guard in the centre before your Chariot leaves home.',
    vi: 'Tượng củng cố trung lộ trước khi Xe ra trận.',
  },
  'i09l2-04.key': {
    en: 'If Red advances with R2+6, you can play P9+1 while your Elephants stay connected.',
    vi: 'Nếu Đỏ đi X2.6, bạn có thể đáp B9.1 mà hai Tượng vẫn bảo vệ nhau.',
  },
  'i09l2-04.error': {
    en: 'Check the order of development and Red’s possible captures.',
    vi: 'Hãy xem lại thứ tự ra quân và những quân Đỏ có thể ăn.',
  },
  'i09l2-04.tempt': {
    en: 'After R1=2, Red can play C8+7 and get a Chariot for a Cannon.',
    vi: 'Sau X1-2, Đỏ có thể đi P8.7 đổi Pháo lấy Xe.',
  },
  'i09l2-05.p': {
    en: 'Free a Horse with a safe Soldier step.',
    vi: 'Hãy tiến Tốt mở đường cho Mã mà không mất quân.',
  },
  'i09.r.later': {
    en: 'Red can gain at least a Soldier a few moves later.',
    vi: 'Sau vài nước, Đỏ có thể ăn hơn ít nhất một Tốt.',
  },
  'i09l2-05.hint': {
    en: 'What limits your Horse’s movement?',
    vi: 'Điều gì đang hạn chế đường đi của Mã?',
  },
  'i09l2-05.purpose': {
    en: 'Your Horse has room to advance and Red cannot take the Soldier at once.',
    vi: 'Mã đã có đường tiến và Đỏ không ăn ngay được Tốt.',
  },
  'i09l2-05.key': {
    en: 'If Red develops with H8+7, you can play P1+1 and keep the Horse’s path open.',
    vi: 'Nếu Đỏ ra Mã bằng M8.7, bạn có thể đáp B1.1 mà đường tiến của Mã vẫn thông.',
  },
  'i09l2-05.error': {
    en: 'Look for a Soldier step that opens a path without costing material.',
    vi: 'Hãy tìm nước tiến Tốt vừa mở đường vừa không mất quân.',
  },
  'i09l2-05.tempt': {
    en: 'C8=9 offers a trade too soon. After R2+9 and H7-8, Red can take your central Soldier with C5+4.',
    vi: 'P8-9 mời đổi Xe quá sớm. Sau X2.9 và M7/8, Đỏ có thể đi P5.4 ăn Tốt đầu.',
  },
  'i09l2-06.p': {
    en: 'Use your file-8 Cannon to limit Red’s Chariot safely.',
    vi: 'Hãy dùng Pháo lộ 8 hạn chế Xe Đỏ mà không mất quân.',
  },
  'i09.r.quiet': {
    en: 'This move defends or retreats when the task calls for active play.',
    vi: 'Nước này chỉ lo phòng thủ hoặc lùi quân trong khi bài yêu cầu chơi chủ động.',
  },
  'i09.r.block': {
    en: 'Your Cannon limits how far Red’s Chariot can go along this file.',
    vi: 'Pháo của bạn hạn chế đường tiến của Xe Đỏ trên lộ này.',
  },
  'i09l2-06.hint': {
    en: 'Which points on the file can Red’s Horse reach?',
    vi: 'Mã Đỏ khống chế những điểm nào trên lộ này?',
  },
  'i09l2-06.purpose': {
    en: 'Your Cannon stays between the Chariots and restricts Red’s advance.',
    vi: 'Pháo đứng giữa hai Xe và cản đường tiến của Xe Đỏ.',
  },
  'i09l2-06.key': {
    en: 'For example, after C8+4 and Red’s C8=7, you can take a Soldier with C8=3.',
    vi: 'Chẳng hạn, sau P8.4, nếu Đỏ đáp P8-7 thì bạn có thể đi P8-3 ăn Tốt.',
  },
  'i09l2-06.error': {
    en: 'Check that your Cannon both limits the Chariot and stays safe.',
    vi: 'Hãy xem Pháo có vừa cản được Xe vừa an toàn không.',
  },
  'i09l2-06.tempt': {
    en: 'C8+3 lets Red take your Cannon with H3+2.',
    vi: 'Sau P8.3, Đỏ có thể đi M3.2 ăn Pháo.',
  },
  'i09.p.chariot': {
    en: 'Bring out your second Chariot safely.',
    vi: 'Hãy ra Xe thứ hai an toàn.',
  },
  'i09l2-07.hint': {
    en: 'Trace the line from Red’s Cannon toward your back rank.',
    vi: 'Hãy nhìn dọc đường Pháo Đỏ xuống hàng đáy của bạn.',
  },
  'i09l2-07.purpose': {
    en: 'Both Chariots are now in play without costing you material.',
    vi: 'Cả hai Xe đã ra trận mà bạn không mất quân.',
  },
  'i09l2-07.key': {
    en: 'After R1+1, if Red plays E7+9 you can continue with P1+1.',
    vi: 'Sau X1.1, nếu Đỏ đi T7.9, bạn có thể tiếp tục bằng B1.1.',
  },
  'i09l2-07.error': {
    en: 'Check whether the Chariot can be taken where it lands.',
    vi: 'Hãy xem Xe có thể bị ăn ở điểm đến không.',
  },
  'i09l2-07.tempt': {
    en: 'After R1=2, Red’s C8+7 takes the Chariot even if you take the Cannon back.',
    vi: 'Sau X1-2, Đỏ đi P8.7 ăn Xe và vẫn hơn quân dù bạn ăn lại Pháo.',
  },
  'i09l3.title': {
    en: 'Black’s counterplay',
    vi: 'Đen phản công',
  },
  'i09l3-01.text': {
    en: 'Red’s Chariot has crossed the river. You can challenge it with C8=9. The Cannon clears file 8, leaving the Chariots face to face. Red has to decide whether to trade.',
    vi: 'Xe Đỏ đã qua sông. Bạn có thể mời đổi Xe bằng P8-9. Pháo nhường lộ 8 cho hai Xe đối mặt. Đỏ phải tính xem có nên đổi Xe không.',
  },
  'i09l3-02.text': {
    en: 'P7+1 opened a path for your Horse. With H7+6 it reaches the riverbank and controls points across the river. Your other Horse still guards the central Soldier.',
    vi: 'B7.1 đã mở đường cho Mã. Với M7.6, Mã lên bờ sông và khống chế các điểm bên kia sông. Mã còn lại vẫn giữ Tốt đầu.',
  },
  'i09l3-03.p': {
    en: 'Which move gives you counterplay?',
    vi: 'Nước nào giúp bạn phản công?',
  },
  'i09l3-03.a': {
    en: 'The Horse reaches the riverbank safely. If Red plays R2+3, you can bring it back with H6-7.',
    vi: 'Mã lên bờ sông an toàn. Nếu Đỏ đi X2.3, bạn có thể lui Mã bằng M6/7.',
  },
  'i09l3-03.b': {
    en: 'Moving the Chariot away leaves your Cannon open to R2+7.',
    vi: 'Nếu bạn bình Xe đi nơi khác, Đỏ có thể đi X2.7 ăn Pháo.',
  },
  'i09l3-03.c': {
    en: 'Here R1=2 puts your Chariot in the path of C8+7.',
    vi: 'X1-2 đưa Xe vào tầm Pháo Đỏ. Đỏ đi P8.7 ăn Xe.',
  },
  'i09l3-04.p': {
    en: 'Advance a Horse to the riverbank without losing anything.',
    vi: 'Hãy đưa Mã lên bờ sông mà không mất quân.',
  },
  'i09.r.jump': {
    en: 'Your Horse advances safely to a more active point.',
    vi: 'Mã tiến lên an toàn và hoạt động linh hoạt hơn.',
  },
  'i09l3-04.hint': {
    en: 'Which points can your Horse reach that Red already attacks?',
    vi: 'Trong các điểm Mã có thể đến, Đỏ đang khống chế những điểm nào?',
  },
  'i09l3-04.h0h5': {
    en: 'Red crosses the river with R2+5. Strengthen the centre with an Elephant without losing anything.',
    vi: 'Đỏ đi X2.5 đưa Xe qua sông. Hãy lên Tượng củng cố trung lộ mà không mất quân.',
  },
  'i09.r.loses': {
    en: 'You lose more material than you gain.',
    vi: 'Bạn bị thiệt quân sau khi đổi.',
  },
  'i09l3-04.hint2': {
    en: 'How can the two Elephants support each other now?',
    vi: 'Làm sao để hai Tượng bảo vệ nhau lúc này?',
  },
  'i09l3-04.done': {
    en: 'One Horse looks across the river while the other Horse and the Elephants cover the centre.',
    vi: 'Một Mã khống chế các điểm bên kia sông, còn Mã kia cùng hai Tượng giữ trung lộ.',
  },
  'i09l3-04.h0h6': {
    en: 'Red sends the Chariot deep into your half with R2+6. Strengthen the centre with an Elephant without losing anything.',
    vi: 'Đỏ đi X2.6 đưa Xe vào sâu bên sân bạn. Hãy lên Tượng củng cố trung lộ mà không mất quân.',
  },
  'i09l3-04.purpose': {
    en: 'You give one Horse room to attack without leaving your central Soldier unguarded.',
    vi: 'Bạn đưa một Mã lên tấn công mà Tốt đầu vẫn có quân giữ.',
  },
  'i09l3-04.key': {
    en: 'If Red plays C8+1, you can bring the Horse back with H6-7.',
    vi: 'Nếu Đỏ đi P8.1, bạn có thể lui Mã bằng M6/7.',
  },
  'i09l3-04.error': {
    en: 'Check the Horse’s safety and who will cover the centre.',
    vi: 'Hãy xem Mã có an toàn không và quân nào sẽ giữ trung lộ.',
  },
  'i09l3-04.tempt': {
    en: 'After H7+8, Red’s Chariot can take your Horse with R2+5.',
    vi: 'Sau M7.8, Đỏ có thể đi X2.5 ăn Mã.',
  },
  'i09l3-05.p': {
    en: 'Challenge the Chariot that crossed the river without losing material.',
    vi: 'Hãy đối đầu với Xe Đỏ đã qua sông mà không mất quân.',
  },
  'i09.r.offer': {
    en: 'The two Chariots face each other. Red has to decide whether to trade.',
    vi: 'Hai Xe đối mặt. Đỏ phải tính xem có nên đổi Xe không.',
  },
  'i09l3-05.hint': {
    en: 'What stands between the two Chariots?',
    vi: 'Quân nào đang đứng giữa hai Xe?',
  },
  'i09l3-05.purpose': {
    en: 'Clearing the file lets your Chariot challenge Red’s directly.',
    vi: 'Khi lộ đã thông, Xe của bạn có thể đối đầu trực tiếp với Xe Đỏ.',
  },
  'i09l3-05.key': {
    en: 'If Red sidesteps with R2=3, you can play H3-2 and still meet C5+4 with H7+5.',
    vi: 'Nếu Đỏ tránh đổi Xe bằng X2-3, bạn có thể đi M3/2 và vẫn đáp được P5.4 bằng M7.5.',
  },
  'i09l3-05.error': {
    en: 'Check whether your move challenges the Chariot without giving anything away.',
    vi: 'Hãy xem nước của bạn có vừa gây sức ép lên Xe Đỏ vừa giữ được quân không.',
  },
  'i09l3-05.tempt': {
    en: 'P7+1 lets Red take that Soldier with P3+1.',
    vi: 'Sau B7.1, Đỏ có thể đi B3.1 ăn ngay Tốt đó.',
  },
  'i09l3-06.p': {
    en: 'Advance a Horse safely for counterplay.',
    vi: 'Hãy tiến Mã an toàn để phản công.',
  },
  'i09l3-06.hint': {
    en: 'Red just shifted a Chariot sideways. Which file does it control now?',
    vi: 'Xe Đỏ vừa bình sang đang khống chế lộ nào?',
  },
  'i09l3-06.purpose': {
    en: 'Your file-3 Horse advances clear of Red’s Chariot.',
    vi: 'Mã lộ 3 tiến lên ngoài tầm ăn của Xe Đỏ.',
  },
  'i09l3-06.key': {
    en: 'For example, after H3+4 and Red’s C8+3, H4+3 takes a Soldier.',
    vi: 'Chẳng hạn, sau M3.4, nếu Đỏ đi P8.3 thì bạn có thể đi M4.3 ăn Tốt.',
  },
  'i09l3-06.error': {
    en: 'Check each landing point against both Red Chariots.',
    vi: 'Hãy xem cả hai Xe Đỏ có thể ăn Mã ở những điểm nào.',
  },
  'i09l3-06.tempt': {
    en: 'H7+6 lands on Red’s file 4, where R4+4 takes the Horse.',
    vi: 'M7.6 đưa Mã đến lộ 4 của Đỏ, để Đỏ đi X4.4 ăn Mã.',
  },
  'i09.p.counter': {
    en: 'Red’s Chariot has crossed the river. Find an active move that loses nothing.',
    vi: 'Xe Đỏ đã qua sông. Hãy tìm nước đi chủ động mà không mất quân.',
  },
  'i09l3-07.hint': {
    en: 'What can your Horse or Cannon do while your Chariot holds its file?',
    vi: 'Mã hoặc Pháo có thể làm gì khi Xe vẫn giữ lộ?',
  },
  'i09l3-07.purpose': {
    en: 'You can create play with a Horse or offer a Chariot trade.',
    vi: 'Bạn có thể tiến Mã phản công hoặc mời đổi Xe.',
  },
  'i09l3-07.key': {
    en: 'After C8=9, if Red takes with R2+3, your Horse can take back with H7-8.',
    vi: 'Sau P8-9, nếu Đỏ đi X2.3 ăn Xe, bạn có thể dùng Mã ăn lại bằng M7/8.',
  },
  'i09l3-07.error': {
    en: 'Look for counterplay and check what Red can capture next.',
    vi: 'Hãy tìm cơ hội phản công và xem nước sau Đỏ có thể ăn gì.',
  },
  'i09l3-07.tempt': {
    en: 'R8=9 leaves your Cannon unguarded against R2+1.',
    vi: 'X8-9 bỏ Pháo, để Đỏ đi X2.1 ăn ngay.',
  },
  'i09l4.title': {
    en: 'When Red deviates',
    vi: 'Khi Đỏ đi khác',
  },
  'i09l4-01.text': {
    en: 'Red’s Five-Seven Cannons target your file-3 Soldier. If you bring the Horse out toward the centre, Red can take that Soldier for free. With H2+1, if Red takes the Soldier, you can advance your file-2 Cannon five steps to attack Red’s file-3 Horse. This also frees your edge Horse to attack the Cannon that took the Soldier.',
    vi: 'Đỏ bố trí Pháo ở lộ 5 và 7, nhắm vào Tốt lộ 3 của bạn. Nếu bạn ra Mã hướng vào trung lộ, Đỏ có thể ăn không Tốt đó. Sau M2.1, nếu Đỏ ăn Tốt, bạn có thể đưa Pháo ở lộ 2 tiến năm bước để bắt Mã lộ 3 của Đỏ. Nước này cũng thông chân Mã biên để bắt Pháo vừa ăn Tốt.',
  },
  'i09l4-02.text': {
    en: 'Red lifts a Chariot early with R1+1. Your two Horses already guard the centre. You can carry on with R9=8 to bring out a Chariot of your own.',
    vi: 'Đỏ nhấc Xe sớm bằng X1.1. Hai Mã của bạn đã giữ trung lộ. Bạn có thể tiếp tục ra Xe bằng X9-8.',
  },
  'i09l4-03.p': {
    en: 'Red lifted a Chariot early. Complete the Screen Horses without losing anything.',
    vi: 'Đỏ nhấc Xe sớm. Hãy lập thế Bình phong mã mà không mất quân.',
  },
  'i09l4-03.hint': {
    en: 'Which piece at home is in the line of Red’s Cannon?',
    vi: 'Quân nào ở hàng đáy đang nằm trên đường ăn của Pháo Đỏ?',
  },
  'i09l4-03.i1d1': {
    en: 'Red moves the Chariot from file 1 to file 6. Bring out a Chariot without losing anything.',
    vi: 'Đỏ bình Xe từ lộ 1 sang lộ 6. Hãy ra Xe mà không mất quân.',
  },
  'i09l4-03.hint2': {
    en: 'Which points near your corners are in the line of Red’s Cannon?',
    vi: 'Những điểm nào gần hai góc bên bạn nằm trên đường ăn của Pháo Đỏ?',
  },
  'i09l4-03.done': {
    en: 'Both Horses guard the centre and your Chariot is in play.',
    vi: 'Hai Mã cùng giữ trung lộ và Xe đã ra trận.',
  },
  'i09l4-03.i1f1': {
    en: 'Red moves the Chariot from file 1 to file 4. Bring out a Chariot without losing anything.',
    vi: 'Đỏ bình Xe từ lộ 1 sang lộ 4. Hãy ra Xe mà không mất quân.',
  },
  'i09l4-03.purpose': {
    en: 'You move the Horse out of the Cannon’s line and reinforce the centre.',
    vi: 'Bạn đưa Mã ra khỏi đường ăn của Pháo và củng cố trung lộ.',
  },
  'i09l4-03.key': {
    en: 'If Red shifts the Cannon with C5=3, you can play P7+1. If Red takes the Soldier with C3+3, H7+8 sets up your Horse to win a Soldier back on file 9.',
    vi: 'Nếu Đỏ bình Pháo bằng P5-3, bạn có thể đi B7.1. Nếu Đỏ đi P3.3 ăn Tốt, bạn có thể đi M7.8 để Mã chuẩn bị ăn lại Tốt ở lộ 9.',
  },
  'i09l4-03.error': {
    en: 'Check the lines of Red’s Cannon and Chariot before developing.',
    vi: 'Trước khi ra quân, hãy xem đường ăn của Pháo và Xe Đỏ.',
  },
  'i09l4-03.tempt': {
    en: 'R1+1 leaves your Horse open to C8+7.',
    vi: 'Sau X1.1, Đỏ có thể đi P8.7 ăn Mã.',
  },
  'i09l4-04.p': {
    en: 'Against the Five-Seven Cannons, the usual point for your second Horse would cost you a Soldier. Where can you develop it safely?',
    vi: 'Đỏ bố trí Pháo ở lộ 5 và 7 nên nếu ra Mã thứ hai như thường lệ, bạn sẽ mất Tốt. Bạn có thể đưa Mã đến đâu cho an toàn?',
  },
  'i09l4-04.r.b9a7': {
    en: 'The edge Horse can cover your file-3 Soldier once your Cannon clears its path.',
    vi: 'Mã biên có thể giữ Tốt lộ 3 khi Pháo của bạn không còn cản chân Mã.',
  },
  'i09l4-04.hint': {
    en: 'Look along Red’s file 7. Which Soldier is under attack?',
    vi: 'Hãy nhìn dọc lộ 7 của Đỏ. Tốt nào đang bị nhắm tới?',
  },
  'i09l4-04.purpose': {
    en: 'Your Horse develops without sitting directly behind the threatened Soldier.',
    vi: 'Mã ra trận mà không đứng ngay sau Tốt đang bị đe dọa.',
  },
  'i09l4-04.key': {
    en: 'If Red plays R2+6, C2=3 clears the Horse’s path to your Soldier.',
    vi: 'Nếu Đỏ đi X2.6, bạn có thể đáp P2-3 để thông chân Mã giữ Tốt.',
  },
  'i09l4-04.error': {
    en: 'Check what Red’s second Cannon can take after you develop.',
    vi: 'Hãy xem Pháo thứ hai của Đỏ có thể ăn gì sau khi bạn ra quân.',
  },
  'i09l4-04.tempt': {
    en: 'After H2+3 the Horse stands behind the Soldier and cannot take back after C7+4.',
    vi: 'Sau M2.3, Mã đứng ngay sau Tốt nên không ăn lại được Pháo khi Đỏ đi P7.4.',
  },
  'i09l4-05.p': {
    en: 'Red has advanced the central Soldier. Strengthen your centre with an Elephant.',
    vi: 'Đỏ đã tiến Tốt đầu. Hãy dùng Tượng củng cố trung lộ.',
  },
  'i09l4-05.hint': {
    en: 'Where can an Elephant help on the same file as Red’s advanced Soldier?',
    vi: 'Tượng có thể đến đâu để giữ lộ có Tốt Đỏ vừa tiến?',
  },
  'i09l4-05.purpose': {
    en: 'Your Elephants now support each other across the centre.',
    vi: 'Hai Tượng giờ bảo vệ nhau ở trung lộ.',
  },
  'i09l4-05.key': {
    en: 'If Red develops with H8+7, you can play P1+1 with your centre reinforced.',
    vi: 'Nếu Đỏ ra Mã bằng M8.7, bạn có thể đi B1.1 vì trung lộ đã được củng cố.',
  },
  'i09l4-05.error': {
    en: 'Check whether your move strengthens the centre and keeps your Soldiers safe.',
    vi: 'Hãy xem nước đi có vừa củng cố trung lộ vừa giữ được Tốt không.',
  },
  'i09l4-05.tempt': {
    en: 'If you play P5+1, Red takes your central Soldier with P5+1.',
    vi: 'Nếu bạn đi B5.1, Đỏ đi B5.1 ăn ngay Tốt đầu của bạn.',
  },
  'i09l4-06.p': {
    en: 'Red’s Cannon has crossed the river. Develop your second Horse to help guard the centre without losing anything.',
    vi: 'Pháo Đỏ đã qua sông. Hãy ra Mã thứ hai để cùng giữ trung lộ mà không mất quân.',
  },
  'i09l4-06.hint': {
    en: 'Which Horse can join in guarding your central Soldier?',
    vi: 'Mã nào có thể cùng giữ Tốt đầu?',
  },
  'i09l4-06.h0g2': {
    en: 'Red brings out a Horse with H2+3. Bring an Elephant to the centre without losing anything.',
    vi: 'Đỏ ra Mã bằng M2.3. Hãy lên Tượng giữa mà không mất quân.',
  },
  'i09l4-06.hint2': {
    en: 'How can the two Elephants support each other now?',
    vi: 'Làm sao để hai Tượng bảo vệ nhau lúc này?',
  },
  'i09l4-06.done': {
    en: 'Your Horses cover the central Soldier and your Elephants guard each other.',
    vi: 'Hai Mã giữ Tốt đầu, hai Tượng giữ nhau.',
  },
  'i09l4-06.b0c2': {
    en: 'Red brings out a Horse with H8+7. Bring an Elephant to the centre without losing anything.',
    vi: 'Đỏ ra Mã bằng M8.7. Hãy lên Tượng giữa mà không mất quân.',
  },
  'i09l4-06.purpose': {
    en: 'You complete the Screen Horses despite Red’s advanced Cannon.',
    vi: 'Dù Pháo Đỏ đã tiến sâu, bạn vẫn lập được thế Bình phong mã.',
  },
  'i09l4-06.key': {
    en: 'For example, if Red plays C5=7, you can make room for your Horse with P3+1.',
    vi: 'Chẳng hạn, nếu Đỏ đi P5-7, bạn có thể đi B3.1 để mở đường cho Mã.',
  },
  'i09l4-06.error': {
    en: 'Check what the advanced Cannon can take as you develop.',
    vi: 'Khi ra quân, hãy xem Pháo Đỏ bên sân bạn có thể ăn gì.',
  },
  'i09l4-06.tempt': {
    en: 'R1=2 puts your Chariot on the same file as Red’s advanced Cannon. Red takes it with C8+4.',
    vi: 'X1-2 đưa Xe đến cùng lộ với Pháo Đỏ đã qua sông. Đỏ đi P8.4 ăn Xe.',
  },
  'i09.p.step': {
    en: 'Advance your file-3 or file-7 Soldier without losing anything.',
    vi: 'Hãy tiến Tốt lộ 3 hoặc 7 mà không mất quân.',
  },
  'i09l4-07.hint': {
    en: 'Which Soldier can make room for the Horse behind it without letting a Red Soldier take it?',
    vi: 'Bạn có thể tiến Tốt nào để mở đường cho Mã phía sau mà không bị Tốt Đỏ ăn?',
  },
  'i09l4-07.purpose': {
    en: 'Red brought a Chariot out early, but your plan is the same. Your file-7 Soldier makes room for the Horse behind it without coming face to face with a Red Soldier.',
    vi: 'Đỏ ra Xe sớm, nhưng kế hoạch của bạn vẫn như cũ. Tốt lộ 7 tiến lên mở đường cho Mã phía sau mà không gặp Tốt Đỏ.',
  },
  'i09l4-07.key': {
    en: 'For example, if Red pulls the Chariot back with R1-1, you can continue with P1+1.',
    vi: 'Chẳng hạn, nếu Đỏ lùi Xe bằng X1/1, bạn có thể đi tiếp B1.1.',
  },
  'i09l4-07.error': {
    en: 'Before you advance a Soldier, check whether Red can take it straight away.',
    vi: 'Trước khi tiến Tốt, hãy xem Đỏ có thể ăn ngay Tốt đó không.',
  },
  'i09l4-07.tempt': {
    en: 'If you play P3+1, Red takes your Soldier with P7+1.',
    vi: 'Nếu bạn đi B3.1, Đỏ ăn Tốt của bạn bằng B7.1.',
  },
  'i09-g1.p': {
    en: 'You play Black against the Central Cannon. Set up the Screen Horses, bring out your pieces and lose nothing.',
    vi: 'Bạn cầm Đen đối phó Pháo đầu. Hãy lập thế Bình phong mã và triển khai quân mà không mất quân.',
  },
  'i09.r.plan.h7h3': {
    en: 'Your Cannon reaches Red’s Soldier line and limits development on that wing.',
    vi: 'Pháo tiến đến hàng Tốt Đỏ, hạn chế Đỏ ra quân ở cánh đó.',
  },
  'i09.r.plan.c6c5': {
    en: 'Advancing your file-3 Soldier makes room for a Horse on that file.',
    vi: 'Tiến Tốt lộ 3 mở đường cho Mã trên lộ này.',
  },
  'i09.r.plan.g6g5': {
    en: 'Advancing your file-7 Soldier makes room for a Horse on that file.',
    vi: 'Tiến Tốt lộ 7 mở đường cho Mã trên lộ này.',
  },
  'i09.r.plan.h7i7': {
    en: 'Your Cannon leaves file 8, so a Chariot can use it later.',
    vi: 'Pháo rời lộ 8 để sau này Xe có thể hoạt động trên lộ đó.',
  },
  'i09.r.plan.c9e7': {
    en: 'Your file-3 Elephant strengthens the centre.',
    vi: 'Tượng lộ 3 lên củng cố trung lộ.',
  },
  'i09.r.plan.g9e7': {
    en: 'Your file-7 Elephant strengthens the centre.',
    vi: 'Tượng lộ 7 lên củng cố trung lộ.',
  },
  'i09.r.plan.g7f5': {
    en: 'Your file-7 Horse reaches the riverbank and controls points across the river.',
    vi: 'Mã lộ 7 lên bờ sông, khống chế các điểm bên kia sông.',
  },
  'i09.r.plan.c7d5': {
    en: 'Your file-3 Horse reaches the riverbank and controls points across the river.',
    vi: 'Mã lộ 3 lên bờ sông, khống chế các điểm bên kia sông.',
  },
  'i09-c01.p': {
    en: 'Red’s central Cannon is aimed at your central Soldier. What’s true here?',
    vi: 'Pháo đầu của Đỏ đang nhắm vào Tốt đầu của bạn. Ở thế này, nhận định nào đúng?',
  },
  'i09-c01.a.t': {
    en: 'The file-3 Horse can take back, so Red gives up a Cannon for a Soldier.',
    vi: 'Mã lộ 3 ăn lại được, nên Đỏ phải đổi Pháo lấy Tốt.',
  },
  'i09-c01.a': {
    en: 'The file-3 Horse has a clear path to the point where your Soldier stands.',
    vi: 'Mã lộ 3 không bị cản chân nên có thể nhảy đến điểm Tốt đầu đang đứng.',
  },
  'i09-c01.b.t': {
    en: 'You have to bring in another piece to guard the Soldier before doing anything else.',
    vi: 'Trước khi làm gì khác, bạn phải đưa thêm một quân đến giữ Tốt đầu.',
  },
  'i09-c01.b': {
    en: 'One guard is enough here because a Cannon is worth more than a Soldier.',
    vi: 'Ở đây chỉ cần một quân giữ Tốt vì Pháo đáng giá hơn Tốt.',
  },
  'i09-c01.c.t': {
    en: 'Both Horses guard the central Soldier, as they always do in the Screen Horses.',
    vi: 'Cả hai Mã đều giữ Tốt đầu, như mọi khi trong thế Bình phong mã.',
  },
  'i09-c01.c': {
    en: 'Only the file-3 Horse guards the Soldier. The Horse at the edge can’t reach that point.',
    vi: 'Chỉ Mã lộ 3 giữ Tốt đầu. Mã biên không tới được điểm đó.',
  },
  'i09-c01.d.t': {
    en: 'The file-3 Horse must now stay where it is for the rest of the game.',
    vi: 'Từ giờ đến hết ván, Mã lộ 3 phải ở nguyên vị trí này.',
  },
  'i09-c01.d': {
    en: 'The Horse can move away once another piece guards the Soldier.',
    vi: 'Khi có quân khác giữ Tốt đầu, Mã có thể rời vị trí này.',
  },
  'i09.p.horse': {
    en: 'Bring out your second Horse without losing anything.',
    vi: 'Hãy ra Mã thứ hai mà không mất quân.',
  },
  'i09-c02.purpose': {
    en: 'The second Horse joins the defence of your central Soldier.',
    vi: 'Mã thứ hai cùng tham gia giữ Tốt đầu.',
  },
  'i09-c02.key': {
    en: 'If Red plays E7+9, you can advance with P1+1 while both Horses guard the centre.',
    vi: 'Nếu Đỏ đi T7.9, bạn có thể tiến Tốt bằng B1.1 trong khi hai Mã giữ trung lộ.',
  },
  'i09-c02.error': {
    en: 'Look beyond the first reply for possible Soldier losses.',
    vi: 'Hãy tính thêm vài nước xem có mất Tốt không.',
  },
  'i09-c02.tempt': {
    en: 'After H2+1, Red can play C8+4. If you then play P1+1, Red’s Cannon takes your file-7 Soldier with C8=3.',
    vi: 'Sau M2.1, Đỏ có thể đi P8.4. Nếu bạn đi tiếp B1.1, Đỏ đi P8-3 ăn Tốt lộ 7 của bạn.',
  },
  'i09-c03.p': {
    en: 'Tap every piece of yours that can take Red’s central Cannon.',
    vi: 'Hãy chạm vào tất cả các quân của bạn có thể ăn Pháo đầu của Đỏ.',
  },
  'i09-c03.x': {
    en: 'Only the file-3 Horse can take it. Your own Cannon blocks the file-7 Horse.',
    vi: 'Chỉ Mã lộ 3 ăn được Pháo. Pháo của bạn cản chân Mã lộ 7.',
  },
  'i09.p.best': {
    en: 'Black to move. Play the best move.',
    vi: 'Đến lượt Đen. Hãy đi nước tốt nhất.',
  },
  'i09.r.take': {
    en: 'You take the piece safely.',
    vi: 'Bạn ăn quân an toàn.',
  },
  'i09-c04.purpose': {
    en: 'You win a Cannon for the central Soldier.',
    vi: 'Bạn đổi Tốt đầu lấy Pháo.',
  },
  'i09-c04.key': {
    en: 'After Red’s R9+1 you can play P1+1 and keep the material gain.',
    vi: 'Sau X9.1 của Đỏ, bạn có thể đi B1.1 và vẫn hơn quân.',
  },
  'i09-c04.error': {
    en: 'Check whether you can win material immediately.',
    vi: 'Hãy xem bạn có thể ăn hơn quân ngay không.',
  },
  'i09-c04.tempt': {
    en: 'R9=8 lets the Cannon escape with C5=9 and take another Soldier.',
    vi: 'Sau X9-8, Pháo Đỏ có thể thoát bằng P5-9 và ăn thêm Tốt.',
  },
  'i09-c05.p': {
    en: 'Bring out your second Horse toward the centre without losing anything.',
    vi: 'Hãy ra Mã thứ hai hướng vào trung lộ mà không mất quân.',
  },
  'i09-c05.i0i1': {
    en: 'Red lifts a Chariot with R1+1. Bring out your file-9 Chariot without losing anything.',
    vi: 'Đỏ nhấc Xe bằng X1.1. Hãy ra Xe lộ 9 mà không mất quân.',
  },
  'i09-c05.done': {
    en: 'Both Horses are in place and you continued development safely.',
    vi: 'Hai Mã đã vào vị trí và bạn tiếp tục triển khai quân an toàn.',
  },
  'i09-c05.h0g2': {
    en: 'Red plays H2+3. Advance your file-3 or file-7 Soldier without losing anything.',
    vi: 'Đỏ đi M2.3. Hãy tiến Tốt lộ 3 hoặc 7 mà không mất quân.',
  },
  'i09-c05.purpose': {
    en: 'Both Horses now protect the central Soldier.',
    vi: 'Cả hai Mã giờ cùng giữ Tốt đầu.',
  },
  'i09-c05.key': {
    en: 'If Red plays A6+5, you can play P1+1 with the Screen Horses in place.',
    vi: 'Nếu Đỏ đi S6.5, bạn có thể đáp B1.1 vì đã lập được thế Bình phong mã.',
  },
  'i09-c05.error': {
    en: 'Check which piece needs to come out now and what Red can take.',
    vi: 'Hãy xem cần ra quân nào lúc này và Đỏ có thể ăn gì.',
  },
  'i09-c05.tempt': {
    en: 'R1=2 lets Red take your Chariot with C8+7.',
    vi: 'Sau X1-2, Đỏ có thể đi P8.7 ăn Xe.',
  },
  'i09-c06.purpose': {
    en: 'The step frees a Horse without offering Red a Soldier.',
    vi: 'Bạn tiến Tốt mở đường cho Mã mà không để Đỏ ăn Tốt.',
  },
  'i09-c06.key': {
    en: 'If Red plays H8+9, you can continue with P1+1.',
    vi: 'Nếu Đỏ đi M8.9, bạn có thể tiếp tục bằng B1.1.',
  },
  'i09-c06.error': {
    en: 'Check which Soldiers would face each other at the river.',
    vi: 'Hãy xem những Tốt nào sẽ đối mặt nhau ở bờ sông.',
  },
  'i09-c06.tempt': {
    en: 'After P7+1 Red can take your Soldier with P3+1.',
    vi: 'Sau B7.1, Đỏ có thể đi B3.1 ăn Tốt.',
  },
  'i09-c07.purpose': {
    en: 'Your second Chariot lifts clear of the corner.',
    vi: 'Xe thứ hai đã tiến ra khỏi góc.',
  },
  'i09-c07.key': {
    en: 'After R1+1 and Red’s R9+1 you can play P1+1 safely.',
    vi: 'Sau X1.1, nếu Đỏ đáp X9.1 thì bạn có thể đi B1.1 an toàn.',
  },
  'i09-c07.error': {
    en: 'Check where Red’s Cannon can capture.',
    vi: 'Hãy xem Pháo Đỏ có thể ăn quân ở đâu.',
  },
  'i09-c07.tempt': {
    en: 'R1=2 allows C8+7, giving Red a Chariot for a Cannon.',
    vi: 'X1-2 để Đỏ đi P8.7 đổi Pháo lấy Xe.',
  },
  'i09.p.elephant': {
    en: 'Bring an Elephant to the centre without losing anything.',
    vi: 'Hãy lên Tượng giữa mà không mất quân.',
  },
  'i09-c08.purpose': {
    en: 'Red’s Cannon is on your Soldier line. Either Elephant can come to the centre and guard the other.',
    vi: 'Pháo Đỏ đã lên đến hàng Tốt của bạn. Lên Tượng giữa từ bên nào thì hai Tượng cũng giữ nhau.',
  },
  'i09-c08.key': {
    en: 'For example, if Red plays R9+1, you can continue with P1+1.',
    vi: 'Chẳng hạn, nếu Đỏ đi X9.1, bạn có thể đi tiếp B1.1.',
  },
  'i09-c08.error': {
    en: 'Check what Red’s Cannons can take after your move.',
    vi: 'Hãy xem sau nước đi của bạn, các Pháo Đỏ có thể ăn quân nào.',
  },
  'i09-c08.tempt': {
    en: 'After P5+1, Red takes your central Soldier with C5+3.',
    vi: 'Nếu bạn đi B5.1, Đỏ đi P5.3 ăn Tốt đầu của bạn.',
  },
  'i09-c09.p': {
    en: 'Advance a Horse without losing anything.',
    vi: 'Hãy tiến Mã mà không mất quân.',
  },
  'i09-c09.h0h6': {
    en: 'Red plays R2+6. Bring an Elephant to the centre without losing anything.',
    vi: 'Đỏ đi X2.6. Hãy lên Tượng giữa mà không mất quân.',
  },
  'i09-c09.done': {
    en: 'A Horse is active at the river and your Elephants are connected.',
    vi: 'Mã đã lên bờ sông và hai Tượng bảo vệ nhau.',
  },
  'i09-c09.b2b6': {
    en: 'Red plays C8+4. Bring an Elephant to the centre without losing anything.',
    vi: 'Đỏ đi P8.4. Hãy lên Tượng giữa mà không mất quân.',
  },
  'i09-c09.purpose': {
    en: 'Your Horse reaches the riverbank within striking distance of a Soldier.',
    vi: 'Mã lên bờ sông và nhắm vào Tốt Đỏ.',
  },
  'i09-c09.key': {
    en: 'If Red plays R2+6, your Horse still attacks the Soldier on your file 3.',
    vi: 'Nếu Đỏ đi X2.6, Mã của bạn vẫn nhắm vào Tốt Đỏ trên lộ 3 của bạn.',
  },
  'i09-c09.error': {
    en: 'Check the safety of your Cannons as well as your Horse.',
    vi: 'Hãy xem cả Pháo lẫn Mã có an toàn không.',
  },
  'i09-c09.tempt': {
    en: 'After H3+2 Red can use your Horse as a screen to take your Cannon with C8+5.',
    vi: 'Sau M3.2, Đỏ có thể dùng Mã của bạn làm ngòi để đi P8.5 ăn Pháo.',
  },
  'i09.p.file': {
    en: 'Advance your file-8 Chariot along its file to a safe point.',
    vi: 'Hãy tiến Xe lộ 8 dọc theo lộ đó đến một điểm an toàn.',
  },
  'i09.r.file': {
    en: 'Your Chariot is active and safe on the open file.',
    vi: 'Xe hoạt động an toàn trên lộ thoáng.',
  },
  'i09-c10.purpose': {
    en: 'Your Chariot uses the file your Cannon cleared.',
    vi: 'Xe tận dụng lộ mà Pháo đã nhường.',
  },
  'i09-c10.key': {
    en: 'After R8+1 and Red’s R3-1, you can play R8+5 and recover a Soldier with C9+4 if Red plays R9+1.',
    vi: 'Sau X8.1, nếu Đỏ đi X3/1, bạn có thể đáp X8.5 rồi đi P9.4 ăn lại Tốt nếu Đỏ đi X9.1.',
  },
  'i09-c10.error': {
    en: 'Check where your Chariot can advance safely and what Red could take in reply.',
    vi: 'Hãy xem Xe có thể tiến đến đâu an toàn và Đỏ có thể ăn gì khi đáp lại.',
  },
  'i09-c10.tempt': {
    en: 'After R8+7 Red can take your Chariot with C5=2.',
    vi: 'Sau X8.7, Đỏ có thể đi P5-2 ăn Xe.',
  },
  'i09.p.safe': {
    en: 'Black to move. Choose a safe move.',
    vi: 'Đến lượt Đen. Hãy chọn một nước an toàn.',
  },
  'i09.r.safe': {
    en: 'You lose no material.',
    vi: 'Bạn không mất quân.',
  },
  'i09-c11.purpose': {
    en: 'You deal with the attack on your Horse.',
    vi: 'Bạn đã xử lý được mối đe dọa đối với Mã.',
  },
  'i09-c11.key': {
    en: 'For example, after H6+7 and Red’s C5=4, you can play A4+5 with your Horse off the Chariot’s file.',
    vi: 'Chẳng hạn, sau M6.7, nếu Đỏ đi P5-4 thì bạn có thể đáp S4.5 vì Mã đã tránh lộ của Xe.',
  },
  'i09-c11.error': {
    en: 'Check what Red’s Chariot attacks.',
    vi: 'Hãy xem Xe Đỏ đang nhắm vào quân nào.',
  },
  'i09-c11.tempt': {
    en: 'After A4+5 Red can take the Horse with R4-1.',
    vi: 'Sau S4.5, Đỏ có thể đi X4/1 ăn Mã.',
  },
  'i09-c12.p': {
    en: 'Black to move. Which of these moves is best?',
    vi: 'Đến lượt Đen. Trong các nước này, nước nào tốt nhất?',
  },
  'i09-c12.a': {
    en: 'P3+1 frees your file-3 Horse and leaves the Cannon protected.',
    vi: 'B3.1 mở đường cho Mã lộ 3 mà Pháo vẫn có quân giữ.',
  },
  'i09-c12.b': {
    en: 'H7+6 lets Red take the Horse with R4+4.',
    vi: 'Sau M7.6, Đỏ có thể đi X4.4 ăn Mã.',
  },
  'i09-c12.c': {
    en: 'R8=9 abandons your Cannon to R2+7.',
    vi: 'X8-9 bỏ Pháo, để Đỏ đi X2.7 ăn Pháo.',
  },
  'i09.p.block': {
    en: 'Use a Cannon to limit Red’s Chariot on your Chariot’s file without losing anything.',
    vi: 'Hãy dùng Pháo hạn chế Xe Đỏ trên lộ có Xe của bạn mà không mất quân.',
  },
  'i09-c13.purpose': {
    en: 'Your Cannon stays between the Chariots and restricts Red’s movement.',
    vi: 'Pháo vẫn đứng giữa hai Xe và hạn chế đường đi của Xe Đỏ.',
  },
  'i09-c13.key': {
    en: 'For example, after C8+2 and Red’s R9=8, you can bring your other Cannon to the centre with C2=5.',
    vi: 'Chẳng hạn, sau P8.2, nếu Đỏ đáp X9-8 thì bạn có thể đưa Pháo kia vào giữa bằng P2-5.',
  },
  'i09-c13.error': {
    en: 'Check the consequences of opening the file.',
    vi: 'Hãy tính xem điều gì xảy ra nếu mở lộ cho Xe.',
  },
  'i09-c13.tempt': {
    en: 'After C8=9 Red can play R2+9. If you take back with H7-8, C5+4 wins your central Soldier.',
    vi: 'Sau P8-9, Đỏ có thể đi X2.9. Nếu bạn đáp M7/8 ăn lại Xe, Đỏ đi P5.4 ăn Tốt đầu.',
  },
  'i09-c14.p': {
    en: 'Advance your file-3 or file-7 Soldier without losing anything.',
    vi: 'Hãy tiến Tốt lộ 3 hoặc 7 mà không mất quân.',
  },
  'i09-c14.b0c2': {
    en: 'Red plays H8+7. Bring an Elephant to the centre without losing anything.',
    vi: 'Đỏ đi M8.7. Hãy lên Tượng giữa mà không mất quân.',
  },
  'i09-c14.done': {
    en: 'You advanced a Soldier safely, then brought an Elephant to the centre.',
    vi: 'Bạn đã tiến Tốt an toàn rồi lên Tượng giữa.',
  },
  'i09-c14.h0g2': {
    en: 'Red plays H2+3. Bring an Elephant to the centre without losing anything.',
    vi: 'Đỏ đi M2.3. Hãy lên Tượng giữa mà không mất quân.',
  },
  'i09-c14.early': {
    en: 'Advancing the file-7 Soldier instead of the file-3 Soldier works too. Red can take your file-3 Soldier, but you can win a Soldier back a few moves later.',
    vi: 'Thay vì tiến Tốt lộ 3, bạn cũng có thể tiến Tốt lộ 7. Đỏ có thể ăn Tốt lộ 3 của bạn, nhưng vài nước sau bạn có thể ăn lại một Tốt.',
  },
  'i09-c14.purpose': {
    en: 'Advancing the Soldier makes room for your Horse. On file 3, it also saves the Soldier from Red’s Chariot.',
    vi: 'Tiến Tốt mở đường cho Mã. Nếu tiến Tốt lộ 3, bạn còn tránh được đòn ăn Tốt của Xe Đỏ.',
  },
  'i09-c14.key': {
    en: 'For example, if Red plays E7+9, you can continue with P1+1.',
    vi: 'Chẳng hạn, nếu Đỏ đi T7.9, bạn có thể đi tiếp B1.1.',
  },
  'i09-c14.error': {
    en: 'What can Red’s Chariot take on your Soldier line?',
    vi: 'Xe Đỏ có thể ăn quân nào trên hàng Tốt của bạn?',
  },
  'i09-c14.tempt': {
    en: 'If you bring out an Elephant first with E3+5, Red takes your file-3 Soldier with R6=7.',
    vi: 'Nếu bạn lên Tượng trước bằng T3.5, Đỏ đi X6-7 ăn Tốt lộ 3 của bạn.',
  },
  'i09-c15.purpose': {
    en: 'Red’s Chariot attacks your unguarded Cannon on file 8. You’ve made the Cannon safe.',
    vi: 'Xe Đỏ nhắm vào Pháo lộ 8 khi chưa có quân nào giữ Pháo. Bạn đã giúp Pháo thoát hiểm.',
  },
  'i09-c15.key': {
    en: 'You can move the Cannon away with C8=9 or guard it with R9=8.',
    vi: 'Bạn có thể đi P8-9 để dời Pháo hoặc đi X9-8 để Xe giữ Pháo.',
  },
  'i09-c15.error': {
    en: 'After your move, can Red take a piece for free?',
    vi: 'Hãy xem sau nước đi của bạn, quân nào có thể bị Đỏ ăn mà bạn không ăn lại được.',
  },
  'i09-c15.tempt': {
    en: 'After P7+1, Red takes your Cannon with R2+7.',
    vi: 'Nếu bạn đi B7.1, Đỏ đi X2.7 ăn Pháo của bạn.',
  },
  'i09-c16.p': {
    en: 'Black to move. Which of these moves is best?',
    vi: 'Đến lượt Đen. Trong các nước này, nước nào tốt nhất?',
  },
  'i09-c16.a': {
    en: 'The Horse comes out safely and joins the defence of your central Soldier.',
    vi: 'Mã ra trận an toàn và cùng giữ Tốt đầu.',
  },
  'i09-c16.b': {
    en: 'The Elephant strengthens the centre but Red can take a wing Soldier with R2=1.',
    vi: 'Tượng củng cố trung lộ nhưng Đỏ có thể đi X2-1 ăn Tốt biên.',
  },
  'i09-c16.c': {
    en: 'Lifting the Chariot lets Red take your Horse with C8+7.',
    vi: 'Nếu bạn nhấc Xe, Đỏ có thể đi P8.7 ăn Mã.',
  },

  // ---------- New course: i10 "Elementary endgames" (S3.7.c; lessons, task i10-g1 and check pool i10-check) ----------
  'i10.title': {
    en: 'Elementary endgames',
    vi: 'Cờ tàn cơ bản',
  },
  'i10.desc': {
    en: 'Bring your General into play and take points away from the enemy General to win with just a few pieces.',
    vi: 'Đưa Tướng vào cuộc, chặn các điểm Tướng đối phương có thể đến để thắng khi chỉ còn ít quân.',
  },
  'i10l1.title': {
    en: 'The General as a fighter',
    vi: 'Tướng tham chiến',
  },
  'i10l1-01.text': {
    en: 'In the endgame your General fights too. The two Generals may never face each other on an open file, so yours takes the whole middle file away from Black’s General. Your Soldier covers the point in front of Black’s General. Black can only play K4-1, and after P6+1 Black has no legal move, so you win.',
    vi: 'Vào tàn cuộc, Tướng của bạn cũng tham chiến. Hai Tướng không được đối mặt khi không có quân ở giữa, nên Tướng của bạn chặn cả trung lộ. Tốt giữ điểm ngay trước mặt Tướng Đen. Đen chỉ có thể đi Tg4/1 và sau B6.1 thì hết nước đi, nên bạn thắng.',
  },
  'i10l1-02.text': {
    en: 'Your General can pin a piece, too. Only Black’s Advisor stands between the Generals, so it can’t leave the file. The only winning move is P2=3, bringing your Soldier next to the Advisor. For example, after K6=5 you take the Advisor with P3=4.',
    vi: 'Tướng của bạn còn có thể ghim quân. Chỉ có Sĩ Đen đứng giữa hai Tướng nên Sĩ không thể rời đường dọc này. Nước duy nhất thắng là B2-3, đưa Tốt đến sát Sĩ. Chẳng hạn, nếu Đen đi Tg6-5 thì bạn ăn Sĩ bằng B3-4.',
  },
  'i10l1-10.text': {
    en: 'When you’re weaker, it’s enough to keep Black from forcing a win. Think ahead: after K6-1 Black takes your Advisor with P3=4 and you have no legal move. A6-5 puts your Advisor beyond the Soldier’s reach, so Black can’t force a win.',
    vi: 'Khi yếu thế, bạn chỉ cần ngăn đối phương ép thắng. Hãy tính trước nước đáp: sau Tg6/1, Đen đi B3-4 ăn Sĩ khiến bạn hết nước đi. S6/5 đưa Sĩ ra ngoài tầm ăn của Tốt nên Đen không thể ép thắng.',
  },
  'i10l1-03.p': {
    en: 'Black to move. Tap every point your General can go to.',
    vi: 'Đến lượt Đen. Chạm vào tất cả các điểm Tướng của bạn có thể đến.',
  },
  'i10l1-03.x': {
    en: 'Red’s Soldier covers one side, and a step to the other side would leave the Generals facing each other. Only the points in front and behind are left.',
    vi: 'Tốt Đỏ chặn một bên, còn nếu sang bên kia thì hai Tướng sẽ đối mặt. Tướng chỉ còn hai điểm có thể đến, một ở phía trước và một ở phía sau.',
  },
  'i10l1-04.p': {
    en: 'Win in two moves. First use your General to take points away from Black’s General.',
    vi: 'Thắng trong hai nước. Trước hết, dùng Tướng của bạn để chặn bớt các điểm Tướng Đen có thể đến.',
  },
  'i10l1-04.hint': {
    en: 'Which file must you keep Black’s General off?',
    vi: 'Bạn cần ngăn Tướng Đen sang lộ nào?',
  },
  'i10l1-04.x': {
    en: 'After K4=5 Black’s General has just one point to go to and must play K4-1. P7+1 takes away the last point, so Black has no legal move and you win.',
    vi: 'Sau Tg4-5, Tướng Đen chỉ còn một điểm có thể đến nên buộc phải đi Tg4/1. B7.1 chặn nốt điểm cuối cùng khiến Đen hết nước đi, nên bạn thắng.',
  },
  'i10l1-05.p': {
    en: 'Your Chariot is under attack. Can you win at once?',
    vi: 'Xe của bạn đang bị tấn công. Bạn có thể thắng ngay bằng nước nào?',
  },
  'i10.r.wins': {
    en: 'You win, and no other move wins faster.',
    vi: 'Bạn thắng và không có nước nào thắng nhanh hơn.',
  },
  'i10.r.hangs': {
    en: 'Your opponent can take another of your pieces. Then the win can no longer be forced.',
    vi: 'Đối phương có thể ăn một quân khác của bạn. Khi đó bạn không còn cách nào ép thắng.',
  },
  'i10.r.slow': {
    en: 'You still win, but another move wins faster.',
    vi: 'Bạn vẫn thắng, nhưng có nước thắng nhanh hơn.',
  },
  'i10.r.taken': {
    en: 'Your opponent can take the piece you just moved. Then the win can no longer be forced.',
    vi: 'Đối phương có thể ăn quân bạn vừa đi. Khi đó bạn không còn cách nào ép thắng.',
  },
  'i10l1-05.hint': {
    en: 'Black’s General already has no point to go to. Which other pieces can Black still move?',
    vi: 'Tướng Đen đã không còn điểm nào có thể đến. Đen còn đi được những quân nào?',
  },
  'i10l1-05.purpose': {
    en: 'The Advisor in front of Black’s General now stands between the two Generals and can’t leave the file. No other piece can move.',
    vi: 'Sĩ trước mặt Tướng Đen giờ đứng giữa hai Tướng nên không thể rời đường dọc này. Các quân khác cũng không đi được.',
  },
  'i10l1-05.key': {
    en: 'None. Black has no legal move, so you win.',
    vi: 'Không có nước đáp. Đen hết nước đi, nên bạn thắng.',
  },
  'i10.fb.win.error': {
    en: 'Before you move, count the points the enemy General can go to afterwards. Could that General or one of its guards then take any of your pieces?',
    vi: 'Trước khi đi, hãy đếm số điểm Tướng đối phương có thể đến sau nước đó. Khi ấy, Tướng đối phương hoặc quân bảo vệ Tướng có thể ăn được quân nào của bạn không?',
  },
  'i10l1-05.tempt': {
    en: 'R6=7 saves your Chariot and still wins, but it takes much longer.',
    vi: 'X6-7 cứu được Xe và vẫn thắng, nhưng mất thêm nhiều nước.',
  },
  'i10l1-06.p': {
    en: 'Black to move. Win in two moves.',
    vi: 'Đến lượt Đen. Thắng trong hai nước.',
  },
  'i10l1-06.hint': {
    en: 'A check gives Red’s General a piece to take. Can you keep the same points covered without giving check?',
    vi: 'Nếu bạn chiếu, Tướng Đỏ sẽ có quân để ăn. Có cách nào vẫn giữ được các điểm đang khống chế mà không cần chiếu?',
  },
  'i10l1-06.purpose': {
    en: 'K4+1 keeps your General on the same file, still blocking it, and leaves Red to move.',
    vi: 'Với Tg4.1, Tướng của bạn vẫn chặn đường dọc cũ và nhường lượt đi cho Đỏ.',
  },
  'i10l1-06.key': {
    en: 'K5-1 is Red’s only move. Play P6+1 and Red has no legal move, so you win.',
    vi: 'Tg5/1 là nước duy nhất của Đỏ. Bạn đi B6.1 khiến Đỏ hết nước đi, nên bạn thắng.',
  },
  'i10l1-06.tempt': {
    en: 'After P6+1 Red’s General can take the Soldier with K5=4. The win can no longer be forced.',
    vi: 'Sau B6.1, Tướng Đỏ có thể ăn Tốt bằng Tg5-4. Bạn không còn cách nào ép thắng.',
  },
  'i10l1-07.p': {
    en: 'Only one move still wins. Find it.',
    vi: 'Chỉ còn một nước thắng. Hãy tìm nước đó.',
  },
  'i10.r.gone': {
    en: 'The win can no longer be forced.',
    vi: 'Bạn không còn cách nào ép thắng.',
  },
  'i10.r.out': {
    en: 'Your opponent can answer the check, and the win can no longer be forced.',
    vi: 'Đối phương có thể đỡ chiếu và bạn không còn cách nào ép thắng.',
  },
  'i10l1-07.hint': {
    en: 'What happens if your Soldier takes the Advisor now? How could your General help?',
    vi: 'Nếu Tốt ăn Sĩ ngay thì sao? Tướng của bạn có thể hỗ trợ thế nào?',
  },
  'i10l1-07.purpose': {
    en: 'Your General pins the Advisor on this file. If Black’s General took your Soldier there after it captured the Advisor, the Generals would face each other.',
    vi: 'Tướng của bạn ghim Sĩ trên đường dọc này. Khi Tốt ăn Sĩ, Tướng Đen không thể ăn lại vì như thế hai Tướng sẽ đối mặt.',
  },
  'i10l1-07.key': {
    en: 'K6=5, for example. Take the Advisor with P3=4.',
    vi: 'Tg6-5 chẳng hạn. Bạn đi B3-4 ăn Sĩ.',
  },
  'i10l1-07.tempt': {
    en: 'P3=4 takes the Advisor with check, but Black’s General can take the Soldier with K6+1. The win can no longer be forced.',
    vi: 'B3-4 ăn Sĩ chiếu Tướng, nhưng Tướng Đen có thể ăn lại Tốt bằng Tg6.1. Bạn không còn cách nào ép thắng.',
  },
  'i10.n.win3.black': {
    en: 'Black to move. Win in three moves.',
    vi: 'Đến lượt Đen. Thắng trong ba nước.',
  },
  'i10l1-08.purpose': {
    en: 'K6+1 is a waiting move. Red’s General still has no point to go to, so Red must move the Advisor.',
    vi: 'Tg6.1 là nước chờ. Tướng Đỏ vẫn không còn điểm nào có thể đến nên Đỏ buộc phải đi Sĩ.',
  },
  'i10l1-08.key': {
    en: 'A4+5 is Red’s only move. K6=5 pins the Advisor between the Generals, and after K5=4 you win with P4=5.',
    vi: 'S4.5 là nước duy nhất của Đỏ. Tg6-5 ghim Sĩ giữa hai Tướng và sau Tg5-4 bạn đi B4-5 để thắng.',
  },
  'i10l1-08.tempt': {
    en: 'After the check P4=5 Red’s General can escape with K5=6. The win can no longer be forced.',
    vi: 'Sau nước chiếu B4-5, Tướng Đỏ có thể thoát bằng Tg5-6. Bạn không còn cách nào ép thắng.',
  },
  'i10.r.loses': {
    en: 'Your opponent can now force a win.',
    vi: 'Giờ đối phương có thể ép thắng.',
  },
  'i10.r.holds': {
    en: 'Your opponent can’t force a win after this move.',
    vi: 'Sau nước này, đối phương không thể ép thắng.',
  },
  'i10l1-09.purpose': {
    en: 'K5+1 brings your General to the front of the palace, where Red can’t force a win.',
    vi: 'Tg5.1 đưa Tướng lên phía trước cung, nơi Đỏ không thể ép thắng.',
  },
  'i10l1-09.key': {
    en: 'K4+1, for example. Red still can’t force a win.',
    vi: 'Tg4.1 chẳng hạn. Đỏ vẫn không thể ép thắng.',
  },
  'i10.fb.hold.error': {
    en: 'Look ahead to your opponent’s reply. Will your General still have a point to go to?',
    vi: 'Hãy tính trước nước đáp của đối phương. Khi đó Tướng của bạn còn điểm nào có thể đến không?',
  },
  'i10l1-09.tempt': {
    en: 'K5-1 shuts your General in on the back rank. Red can force a win with P7=6.',
    vi: 'Tg5/1 khiến Tướng của bạn bị nhốt ở hàng cuối bên mình. Đỏ có thể ép thắng bằng B7-6.',
  },
  'i10l2.title': {
    en: 'Soldiers and the bare General',
    vi: 'Tốt đấu Tướng đơn',
  },
  'i10l2-01.text': {
    en: 'It’s Black’s turn. Black’s General isn’t in check, but Black has no legal move, so you win. Your Soldier covers two marked points. Your General takes away the third because the two Generals may never face each other on an open file.',
    vi: 'Đến lượt Đen. Tướng Đen không bị chiếu nhưng Đen đã hết nước đi, nên bạn thắng. Tốt của bạn giữ hai điểm được đánh dấu. Tướng của bạn chặn điểm thứ ba vì hai Tướng không được đối mặt khi không có quân ở giữa.',
  },
  'i10l2-02.text': {
    en: 'A Soldier can never go back. On the last rank it can only go sideways and no longer covers a point in front. After P7+1 the win can no longer be forced. P7=6 brings the Soldier sideways towards Black’s General and wins in two moves.',
    vi: 'Tốt không thể lùi. Đến hàng cuối, Tốt chỉ đi ngang được và không còn giữ điểm nào phía trước. Sau B7.1, bạn không còn cách nào ép thắng. Đi ngang B7-6 đưa Tốt lại gần Tướng Đen và giúp bạn thắng trong hai nước.',
  },
  'i10l2-03.p': {
    en: 'Bring your Soldier closer to Black’s General and win in two moves.',
    vi: 'Đưa Tốt lại gần Tướng Đen để thắng trong hai nước.',
  },
  'i10l2-03.hint': {
    en: 'Your Soldier is already on the right rank. Which way should it go now?',
    vi: 'Tốt đã đứng đúng hàng. Giờ nên đi theo hướng nào?',
  },
  'i10l2-03.x': {
    en: 'After P1=2, whichever way Black’s General steps, play P2=3. Black has no legal move, so you win.',
    vi: 'Sau B1-2, dù Tướng Đen tiến hay lùi, bạn đều đi B2-3. Đen hết nước đi, nên bạn thắng.',
  },
  'i10l2-04.p': {
    en: 'Black to move. Win in two moves with your Soldiers.',
    vi: 'Đến lượt Đen. Dùng hai Tốt để thắng trong hai nước.',
  },
  'i10l2-04.hint': {
    en: 'Which Soldier should stay put because it covers the point directly in front of Red’s General?',
    vi: 'Tốt nào cần đứng yên vì đang giữ điểm ngay trước mặt Tướng Đỏ?',
  },
  'i10l2-04.x': {
    en: 'After P5+1 Red can only play K6-1. Play P5+1 again and Red has no legal move, so you win.',
    vi: 'Sau B5.1, Đỏ chỉ có thể đi Tg6/1. Bạn đi tiếp B5.1 khiến Đỏ hết nước đi, nên bạn thắng.',
  },
  'i10l2-05.p': {
    en: 'Win in four moves. Black will reply after each of your first three moves.',
    vi: 'Thắng trong bốn nước. Đen sẽ đáp lại từng nước trong ba nước đầu của bạn.',
  },
  'i10l2-05.hint': {
    en: 'How can you bring the Soldier closer to Black’s General and save the forward step for later?',
    vi: 'Làm sao đưa Tốt lại gần Tướng Đen mà vẫn để dành nước tiến cho lúc sau?',
  },
  'i10l2-05.done': {
    en: 'Black has no legal move, so you win.',
    vi: 'Đen hết nước đi, nên bạn thắng.',
  },
  'i10.r.last': {
    en: 'On the last rank a Soldier can only go sideways. The win can no longer be forced.',
    vi: 'Ở hàng cuối, Tốt chỉ có thể đi ngang. Bạn không còn cách nào ép thắng.',
  },
  'i10l2-05.purpose': {
    en: 'Your Soldier moves sideways towards Black’s General first. You can still choose when to advance.',
    vi: 'Tốt đi ngang để đến gần Tướng Đen trước. Bạn vẫn có thể chọn lúc tiến Tốt.',
  },
  'i10l2-05.key': {
    en: 'K5=6 or K5+1. Either way, bring your Soldier one file closer with P7=6.',
    vi: 'Tg5-6 hoặc Tg5.1. Dù Đen đi nước nào, bạn cũng đi B7-6 để đưa Tốt lại gần thêm một lộ.',
  },
  'i10l2-05.tempt': {
    en: 'P8+1 still wins, but it takes six moves instead of four.',
    vi: 'B8.1 vẫn thắng, nhưng cần tới sáu nước thay vì bốn.',
  },
  'i10l2-06.p': {
    en: 'Black to move. Find the only winning move.',
    vi: 'Đến lượt Đen. Tìm nước thắng duy nhất.',
  },
  'i10l2-06.hint': {
    en: 'If your Soldier advances, where can Red’s General go?',
    vi: 'Nếu Tốt tiến lên, Tướng Đỏ có thể đến điểm nào?',
  },
  'i10l2-06.purpose': {
    en: 'P6=5 leaves Red’s General no point to go to. Only the Advisor can move.',
    vi: 'Sau B6-5, Tướng Đỏ không còn điểm nào có thể đến. Chỉ Sĩ đi được.',
  },
  'i10l2-06.key': {
    en: 'A6+5 is Red’s only move. Take the Advisor with check by playing P5+1.',
    vi: 'S6.5 là nước duy nhất của Đỏ. Bạn đi B5.1 ăn Sĩ chiếu Tướng.',
  },
  'i10l2-06.tempt': {
    en: 'After P6+1 Red’s General can come out with K6+1. The win can no longer be forced.',
    vi: 'Sau B6.1, Tướng Đỏ có thể tiến ra bằng Tg6.1. Bạn không còn cách nào ép thắng.',
  },
  'i10.r.loses1': {
    en: 'Your opponent can win at once.',
    vi: 'Đối phương có thể thắng ngay.',
  },
  'i10l2-07.purpose': {
    en: 'Your Advisor moves out of the Soldier’s reach, and your General still has two points to go to.',
    vi: 'Sĩ tránh được Tốt và Tướng của bạn vẫn còn hai điểm có thể đến.',
  },
  'i10l2-07.key': {
    en: 'K5=6, for example. Black still can’t force a win.',
    vi: 'Tg5-6 chẳng hạn. Đen vẫn không thể ép thắng.',
  },
  'i10l2-07.tempt': {
    en: 'After K6+1 Black takes your Advisor with check by playing P5+1. Whichever way your General goes, K5+1 leaves you no legal move, so Black wins.',
    vi: 'Sau Tg6.1, Đen đi B5.1 ăn Sĩ chiếu Tướng. Dù Tướng của bạn tiến hay lùi, Đen đi Tg5.1 khiến bạn hết nước đi, nên Đen thắng.',
  },
  'i10l2-08.purpose': {
    en: 'The rear Soldier moves closer to Red’s General. The front Soldier stays on the last rank, ready to give mate if Red moves the Advisor.',
    vi: 'Tốt sau đến gần Tướng Đỏ hơn. Tốt trước vẫn ở hàng cuối, sẵn sàng chiếu bí nếu Đỏ đi Sĩ.',
  },
  'i10l2-08.key': {
    en: 'K6=5, then play P3=4. If Red moves the Advisor instead, P2=3 is checkmate.',
    vi: 'Tg6-5, bạn đáp B3-4. Nếu Đỏ đi Sĩ thì B2-3 chiếu bí.',
  },
  'i10l2-08.tempt': {
    en: 'Checking with the front Soldier lets Red’s General reach the middle file with K6=5. The win can no longer be forced.',
    vi: 'Dùng Tốt trước để chiếu sẽ cho Tướng Đỏ cơ hội ra trung lộ bằng Tg6-5. Bạn không còn cách nào ép thắng.',
  },
  'i10l3.title': {
    en: 'The Chariot finishes',
    vi: 'Xe kết thúc ván cờ',
  },
  'i10l3-01.text': {
    en: 'Your Chariot checks along the file and covers the points in front of and behind Black’s General. Your General takes away the point on the middle file. The Elephant can’t get between the Chariot and the General. That’s checkmate.',
    vi: 'Xe của bạn chiếu dọc, giữ cả điểm phía trước lẫn điểm phía sau Tướng Đen. Tướng của bạn chặn điểm ở trung lộ. Tượng không thể xen vào đỡ chiếu. Vậy là chiếu bí.',
  },
  'i10l3-02.text': {
    en: 'R5=6 and R5+1 both give check right next to Black’s General, which can simply take the Chariot. Play K4=5 first. Your General now guards the middle file, where taking the Chariot would leave the Generals facing each other. Black’s General has just one point to go to, and you win in three moves.',
    vi: 'Cả X5-6 và X5.1 đều chiếu sát Tướng Đen nên Tướng Đen có thể ăn ngay Xe. Hãy đi Tg4-5 trước. Tướng của bạn giữ trung lộ, khiến Tướng Đen không thể ăn Xe trên lộ này vì hai Tướng sẽ đối mặt. Tướng Đen chỉ còn một điểm có thể đến và bạn thắng trong ba nước.',
  },
  'i10l3-03.p': {
    en: 'Use a pin to win in two moves.',
    vi: 'Dùng đòn ghim để thắng trong hai nước.',
  },
  'i10l3-03.hint': {
    en: 'Which file do Black’s General and Advisor share?',
    vi: 'Tướng và Sĩ Đen cùng đứng trên lộ nào?',
  },
  'i10l3-03.x': {
    en: 'After R8=4 the Advisor can’t leave the file, so Black must play K6-1. R4+2 takes the Advisor and gives checkmate.',
    vi: 'Sau X8-4, Sĩ không thể rời đường dọc này nên Đen buộc phải đi Tg6/1. X4.2 ăn Sĩ và chiếu bí.',
  },
  'i10l3-04.p': {
    en: 'Win in two moves as Black. Start with a Chariot move that gives no check.',
    vi: 'Cầm Đen, thắng trong hai nước. Đầu tiên hãy đi Xe mà không chiếu.',
  },
  'i10l3-04.hint': {
    en: 'How can your Chariot check Red’s General along the file from outside the palace, where the General can’t take it?',
    vi: 'Làm sao để Xe chiếu dọc từ ngoài cung, nơi Tướng Đỏ không thể ăn Xe?',
  },
  'i10l3-04.x': {
    en: 'R3-2 prepares a check from outside the palace, where Red’s General can’t take your Chariot. Whatever Red plays, R3=4 is checkmate.',
    vi: 'X3/2 chuẩn bị chiếu từ ngoài cung, nơi Tướng Đỏ không thể ăn Xe. Dù Đỏ đi nước nào, X3-4 cũng chiếu bí.',
  },
  'i10l3-05.p': {
    en: 'Red to move. Win in two moves.',
    vi: 'Đến lượt Đỏ. Thắng trong hai nước.',
  },
  'i10l3-05.hint': {
    en: 'The Advisor attacks your Chariot. Where can your Chariot stay safe and still threaten Black’s General?',
    vi: 'Sĩ đang dọa ăn Xe. Đặt Xe ở đâu để vừa an toàn vừa uy hiếp Tướng Đen?',
  },
  'i10l3-05.purpose': {
    en: 'On the middle file your Chariot is safe and pins the Advisor.',
    vi: 'Ở trung lộ, Xe của bạn vừa an toàn vừa ghim được Sĩ.',
  },
  'i10l3-05.key': {
    en: 'K5=4 is Black’s only move. R5+1 takes the Advisor and leaves Black no legal move, so you win.',
    vi: 'Tg5-4 là nước duy nhất của Đen. X5.1 ăn Sĩ khiến Đen hết nước đi, nên bạn thắng.',
  },
  'i10l3-05.tempt': {
    en: 'After the check R6+2 the Advisor can take your Chariot with A5-4. The win can no longer be forced.',
    vi: 'Sau nước chiếu X6.2, Sĩ có thể ăn Xe bằng S5/4. Bạn không còn cách nào ép thắng.',
  },
  'i10l3-06.p': {
    en: 'All four moves win for Black. Which one wins in two moves?',
    vi: 'Cả bốn nước đều giúp Đen thắng. Nước nào giúp bạn thắng trong hai nước?',
  },
  'i10l3-06.a': {
    en: 'K4=5 takes the middle file away from Red’s General. Whatever Red plays, R3=6 is checkmate.',
    vi: 'Với Tg4-5, Tướng của bạn chặn trung lộ. Dù Đỏ đi nước nào, X3-6 cũng chiếu bí.',
  },
  'i10l3-06.b': {
    en: 'R3=6 gives check, but Red’s General can reach the middle file with K4=5. You need four moves to win.',
    vi: 'X3-6 chiếu Tướng, nhưng Tướng Đỏ có thể ra trung lộ bằng Tg4-5. Bạn cần bốn nước để thắng.',
  },
  'i10l3-06.c': {
    en: 'R3-1 takes an Elephant but gives Red time for K4=5. You need four moves to win.',
    vi: 'X3/1 ăn Tượng nhưng cho Đỏ thời gian đi Tg4-5. Bạn cần bốn nước để thắng.',
  },
  'i10l3-06.d': {
    en: 'R3+3 takes the other Elephant. You need five moves to win.',
    vi: 'X3.3 ăn con Tượng còn lại. Bạn cần năm nước để thắng.',
  },
  'i10.n.win2.black': {
    en: 'Black to move. Win in two moves.',
    vi: 'Đến lượt Đen. Thắng trong hai nước.',
  },
  'i10l3-07.purpose': {
    en: 'K5=4 puts your General on the same file as Red’s General. One Advisor is pinned between the Generals, and your Chariot pins the other.',
    vi: 'Tg5-4 đưa Tướng của bạn sang cùng lộ với Tướng Đỏ. Một Sĩ bị ghim giữa hai Tướng, còn Sĩ kia bị Xe của bạn ghim.',
  },
  'i10l3-07.key': {
    en: 'K6-1 is Red’s only move. R7=5 takes an Advisor and leaves Red no legal move, so you win.',
    vi: 'Tg6/1 là nước duy nhất của Đỏ. X7-5 ăn Sĩ khiến Đỏ hết nước đi, nên bạn thắng.',
  },
  'i10l3-07.tempt': {
    en: 'R7=5 takes one Advisor at once, but the other can take your Chariot with A6-5. The win can no longer be forced.',
    vi: 'X7-5 ăn ngay một Sĩ, nhưng Sĩ kia có thể ăn lại Xe bằng S6/5. Bạn không còn cách nào ép thắng.',
  },
  'i10.n.win3.red': {
    en: 'Red to move. Win in three moves.',
    vi: 'Đến lượt Đỏ. Thắng trong ba nước.',
  },
  'i10l3-08.purpose': {
    en: 'K4=5 pins the Advisor in front of Black’s General. Black can only play K5=4.',
    vi: 'Tg4-5 ghim Sĩ trước mặt Tướng Đen. Đen chỉ có thể đi Tg5-4.',
  },
  'i10l3-08.key': {
    en: 'K5=4, then give check with R4=6. For example, if Black plays A5+4, R6+4 takes the Advisor and gives checkmate.',
    vi: 'Tg5-4, bạn đi X4-6 chiếu Tướng. Chẳng hạn, nếu Đen đi S5.4 thì bạn đi X6.4 ăn Sĩ và chiếu bí.',
  },
  'i10l3-08.tempt': {
    en: 'R4+6 takes an Advisor with check, but the other Advisor can take your Chariot with A5-6. The win can no longer be forced.',
    vi: 'X4.6 ăn Sĩ chiếu Tướng, nhưng Sĩ kia có thể ăn lại Xe bằng S5/6. Bạn không còn cách nào ép thắng.',
  },
  'i10l4.title': {
    en: 'Restrict the General first',
    vi: 'Chặn đường Tướng trước',
  },
  'i10l4-01.text': {
    en: 'Before you check, count the points Black’s General can go to afterwards. After P6+1 it can go to all three marked points, taking your Soldier on one of them. The win can no longer be forced. The quiet K4=5 leaves just one point and wins in two moves.',
    vi: 'Trước khi chiếu, hãy đếm số điểm Tướng Đen có thể đến sau nước chiếu. Sau B6.1, Tướng Đen có thể đến cả ba điểm được đánh dấu, kể cả điểm Tốt vừa tiến lên để chiếu. Tướng Đen có thể ăn Tốt và bạn không còn cách nào ép thắng. Tg4-5 không chiếu nhưng chỉ để lại một điểm cho Tướng Đen và giúp bạn thắng trong hai nước.',
  },
  'i10l4-02.text': {
    en: 'R6+1 gives no check, yet Black’s General has no point to go to. You win in three moves. The check R6=5 also wins, but takes five moves. If you check with R6+2, Black’s General can take the Chariot with K5=4.',
    vi: 'X6.1 không chiếu nhưng khiến Tướng Đen không còn điểm nào có thể đến. Bạn thắng trong ba nước. Nước chiếu X6-5 cũng thắng nhưng cần tới năm nước. Nếu bạn chiếu bằng X6.2, Tướng Đen có thể ăn Xe bằng Tg5-4.',
  },
  'i10l4-03.p': {
    en: 'Keep the win and leave Black’s General just one point to go to.',
    vi: 'Đi một nước vừa giữ được thế thắng vừa khiến Tướng Đen chỉ còn một điểm có thể đến.',
  },
  'i10.r.tight': {
    en: 'You still win and leave the enemy General no more points than allowed.',
    vi: 'Bạn vẫn thắng và số điểm Tướng đối phương có thể đến không vượt quá mức yêu cầu.',
  },
  'i10.r.loose': {
    en: 'You still win, but the enemy General has more points to go to than allowed.',
    vi: 'Bạn vẫn thắng, nhưng số điểm Tướng đối phương có thể đến vượt quá mức yêu cầu.',
  },
  'i10l4-03.hint': {
    en: 'Which points can Black’s General go to now? Which of your pieces can take one of them away?',
    vi: 'Tướng Đen có thể đến những điểm nào lúc này? Quân nào của bạn có thể chặn một trong các điểm đó?',
  },
  'i10l4-03.purpose': {
    en: 'Black’s General has just one point to go to, so you know Black’s next move.',
    vi: 'Tướng Đen chỉ còn một điểm có thể đến nên bạn biết trước nước đi của Đen.',
  },
  'i10l4-03.key': {
    en: 'Black has only one legal move. For example, after K4=5 Black must play K4-1, and P7+1 leaves Black no legal move, so you win.',
    vi: 'Đen chỉ có một nước đi hợp lệ. Chẳng hạn, sau Tg4-5, Đen buộc phải đi Tg4/1 và bạn đi B7.1 khiến Đen hết nước đi, nên bạn thắng.',
  },
  'i10l4-03.tempt': {
    en: 'After the check P7=6 Black’s General can take the Soldier with K4+1. The win can no longer be forced.',
    vi: 'Sau nước chiếu B7-6, Tướng Đen có thể ăn Tốt bằng Tg4.1. Bạn không còn cách nào ép thắng.',
  },
  'i10l4-04.p': {
    en: 'Black to move. Leave Red’s General no point to go to.',
    vi: 'Đến lượt Đen. Hãy đi sao cho Tướng Đỏ không còn điểm nào có thể đến.',
  },
  'i10l4-04.hint': {
    en: 'Which rank is still open to Red’s General?',
    vi: 'Tướng Đỏ còn có thể đi sang hàng nào?',
  },
  'i10l4-04.purpose': {
    en: 'R2+1 covers the rank behind Red’s General. Only the Elephant on the middle file can move.',
    vi: 'X2.1 khống chế hàng ngay sau lưng Tướng Đỏ. Chỉ Tượng ở trung lộ còn đi được.',
  },
  'i10l4-04.key': {
    en: 'E5-3, for example, then play R2-2. After K4-1, R2=6 is checkmate.',
    vi: 'T5/3 chẳng hạn, bạn đáp X2/2. Sau Tg4/1, X2-6 chiếu bí.',
  },
  'i10l4-04.tempt': {
    en: 'R2=5 takes an Elephant with check, but the other Elephant can take your Chariot with E7+5. The win can no longer be forced.',
    vi: 'X2-5 ăn Tượng chiếu Tướng, nhưng Tượng kia có thể ăn lại Xe bằng T7.5. Bạn không còn cách nào ép thắng.',
  },
  'i10l4-05.a': {
    en: 'K6=5 leaves Black’s General no point to go to. Only the Advisor can move.',
    vi: 'Sau Tg6-5, Tướng Đen không còn điểm nào có thể đến. Chỉ Sĩ đi được.',
  },
  'i10l4-05.b': {
    en: 'P7=6 gives check, but Black’s General can reach the middle file with K4=5. The win can no longer be forced.',
    vi: 'B7-6 chiếu Tướng, nhưng Tướng Đen có thể ra trung lộ bằng Tg4-5. Bạn không còn cách nào ép thắng.',
  },
  'i10l4-05.c': {
    en: 'After the check P7+1 Black’s General can step onto the middle file with K4=5. The win can no longer be forced.',
    vi: 'Sau nước chiếu B7.1, Tướng Đen có thể ra trung lộ bằng Tg4-5. Bạn không còn cách nào ép thắng.',
  },
  'i10l4-05.d': {
    en: 'P8+1 puts your Soldier on the last rank, where it covers nothing in front. Black’s General can escape with K4=5 and the win can no longer be forced.',
    vi: 'B8.1 đưa Tốt đến hàng cuối, nơi Tốt không còn giữ điểm nào phía trước. Tướng Đen có thể thoát bằng Tg4-5 và bạn không còn cách nào ép thắng.',
  },
  'i10l4-06.p': {
    en: 'Black to move. Win in two moves.',
    vi: 'Đến lượt Đen. Thắng trong hai nước.',
  },
  'i10l4-06.hint': {
    en: 'Where should your General stand so that your next check leaves Red’s General no point to go to?',
    vi: 'Tướng của bạn cần đứng ở đâu để khi bạn chiếu ở nước sau, Tướng Đỏ không còn điểm nào có thể đến?',
  },
  'i10l4-06.purpose': {
    en: 'With K6=5 your General takes over the middle file so your Chariot can leave it to give check.',
    vi: 'Sau Tg6-5, Tướng của bạn thay Xe giữ trung lộ nên Xe có thể đi ngang chiếu Tướng.',
  },
  'i10l4-06.key': {
    en: 'Whatever Red plays, R5=4 is checkmate.',
    vi: 'Dù Đỏ đi nước nào, X5-4 cũng chiếu bí.',
  },
  'i10l4-06.tempt': {
    en: 'After the check R5+9 Red’s General can take the Chariot with K6=5. The win can no longer be forced.',
    vi: 'Sau nước chiếu X5.9, Tướng Đỏ có thể ăn Xe bằng Tg6-5. Bạn không còn cách nào ép thắng.',
  },
  'i10l4-07.p': {
    en: 'Black to move. Keep the win and leave Red’s General no point to go to.',
    vi: 'Đến lượt Đen. Đi một nước vừa giữ được thế thắng vừa khiến Tướng Đỏ không còn điểm nào có thể đến.',
  },
  'i10l4-07.purpose': {
    en: 'After P3+1 or P3=4, only Red’s Advisor can move.',
    vi: 'Sau B3.1 hoặc B3-4, Đỏ chỉ còn đi được Sĩ.',
  },
  'i10l4-07.key': {
    en: 'A4+5 is Red’s only move. For example, if you started with P3=4, continue with P2=3.',
    vi: 'S4.5 là nước duy nhất của Đỏ. Chẳng hạn, nếu đã đi B3-4 thì bạn đi tiếp B2-3.',
  },
  'i10l4-07.tempt': {
    en: 'After the check P2=3 Red’s General can come out with K6+1. The win can no longer be forced.',
    vi: 'Sau nước chiếu B2-3, Tướng Đỏ có thể tiến ra bằng Tg6.1. Bạn không còn cách nào ép thắng.',
  },
  'i10l4-08.purpose': {
    en: 'This check leaves Black’s General just one point to go to.',
    vi: 'Sau nước chiếu này, Tướng Đen chỉ còn một điểm có thể đến.',
  },
  'i10l4-08.key': {
    en: 'K4-1 is Black’s only move. Play P5+1 to take the Advisor with check.',
    vi: 'Tg4/1 là nước duy nhất của Đen. Bạn đi B5.1 ăn Sĩ chiếu Tướng.',
  },
  'i10l4-08.tempt': {
    en: 'After K5+1 Black’s General can retreat with K4-1. The win can no longer be forced.',
    vi: 'Sau Tg5.1, Tướng Đen có thể lùi bằng Tg4/1. Bạn không còn cách nào ép thắng.',
  },
  'i10-g1.p': {
    en: 'You play Red, and Black’s Elephant attacks your Chariot. Win within 12 moves by giving checkmate or leaving Black no legal move.',
    vi: 'Bạn cầm Đỏ và Tượng Đen đang dọa ăn Xe của bạn. Hãy thắng trong tối đa 12 nước bằng cách chiếu bí hoặc khiến Đen hết nước đi.',
  },
  'i10.fb.win.purpose': {
    en: 'You can still force a win.',
    vi: 'Bạn vẫn có thể ép thắng.',
  },
  'i10.fb.win.key': {
    en: 'You can win against every reply.',
    vi: 'Dù đối phương đáp thế nào, bạn vẫn có thể thắng.',
  },
  'i10.fb.hold.purpose': {
    en: 'This move keeps your opponent from forcing a win.',
    vi: 'Nước này khiến đối phương không thể ép thắng.',
  },
  'i10.fb.hold.key': {
    en: 'Even the strongest reply can’t force a win.',
    vi: 'Ngay cả nước đáp mạnh nhất cũng không thể ép thắng.',
  },
  'i10.n.win2.red': {
    en: 'Red to move. Win in two moves.',
    vi: 'Đến lượt Đỏ. Thắng trong hai nước.',
  },

  // ---------- New course: i11 "From opening to middlegame" (S3.7.d; lessons, tasks i11-g1 and i11-g2, check pool i11-check) ----------
  'i11-c01.a.t': {
    en: 'All three points are settled, so Black can choose a target.',
    vi: 'Đen đã đạt cả ba mục và có thể chọn mục tiêu.',
  },
  'i11-c01.b.t': {
    en: 'One point remains because an Elephant still has to reach the centre.',
    vi: 'Còn thiếu một mục vì Đen vẫn phải đưa Tượng vào giữa.',
  },
  'i11-c01.c.t': {
    en: 'One point remains, but two pieces are enough to attack.',
    vi: 'Còn thiếu một mục, nhưng hai quân đã đủ để tấn công.',
  },
  'i11-c01.p': {
    en: 'Go through Black’s checklist. Which statement is right?',
    vi: 'Rà lại bảng kiểm của Đen. Nhận định nào đúng?',
  },
  'i11-c05.a.t': {
    en: 'The Soldier on file 7.',
    vi: 'Tốt lộ 7.',
  },
  'i11-c05.b.t': {
    en: 'The central Soldier.',
    vi: 'Tốt đầu.',
  },
  'i11-c05.c.t': {
    en: 'The Chariot on file 2.',
    vi: 'Xe lộ 2.',
  },
  'i11-c05.p': {
    en: 'Which of these three Black pieces is the best target now?',
    vi: 'Trong ba quân Đen này, quân nào là mục tiêu tốt nhất lúc này?',
  },
  'i11-g1.p': {
    en: 'As Red after the opening, you have 8 moves. Keep your pieces safe. At the end, at least two of your pieces must attack the same enemy piece. If you take your target early, choose a new one. After the prepared moves, your partner only avoids losing material: it adds no pressure of its own.',
    vi: 'Bạn cầm Đỏ sau khai cuộc và có 8 nước. Hãy giữ an toàn cho các quân. Khi ván đấu kết thúc, ít nhất hai quân của bạn phải cùng đánh một quân đối phương. Nếu ăn được mục tiêu sớm, hãy chọn mục tiêu mới. Sau các nước đã chuẩn bị, bạn tập chỉ tránh mất quân: nó không tự tạo thêm sức ép.',
  },
  'i11-g2.p': {
    en: 'As Black after the opening, you have 8 moves. Keep your pieces safe. At the end, at least two of your pieces must attack the same enemy piece. If you take your target early, choose a new one. After the prepared moves, your partner only avoids losing material: it adds no pressure of its own.',
    vi: 'Bạn cầm Đen sau khai cuộc và có 8 nước. Hãy giữ an toàn cho các quân. Khi ván đấu kết thúc, ít nhất hai quân của bạn phải cùng đánh một quân đối phương. Nếu ăn được mục tiêu sớm, hãy chọn mục tiêu mới. Sau các nước đã chuẩn bị, bạn tập chỉ tránh mất quân: nó không tự tạo thêm sức ép.',
  },
  'i11.desc': {
    en: 'Play both Red and Black as you check your development, choose a target and follow a plan.',
    vi: 'Cầm Đỏ rồi cầm Đen, bạn kiểm tra xem đã triển khai quân xong chưa, chọn mục tiêu và đi tiếp theo kế hoạch.',
  },
  'i11.done.other': {
    en: 'This move also fits the plan. The exercise ends here.',
    vi: 'Nước này cũng hợp với kế hoạch. Bài tập kết thúc ở đây.',
  },
  'i11.fb.check.error': {
    en: 'Go through the checklist and find the missing point. What can your opponent take after your move?',
    vi: 'Rà lại bảng kiểm xem còn thiếu mục nào. Sau nước bạn đi, đối phương có thể ăn quân nào?',
  },
  'i11.fb.check.key': {
    en: 'Check what your opponent can take in reply.',
    vi: 'Xem đối phương có thể đáp lại bằng cách ăn quân nào.',
  },
  'i11.fb.check.purpose': {
    en: 'The checklist covers both Chariots, both Horses and the General’s safety.',
    vi: 'Bảng kiểm gồm hai Xe, hai Mã và việc che chắn cho Tướng.',
  },
  'i11.fb.m1': {
    en: 'Check your development before rushing to attack.',
    vi: 'Kiểm tra việc triển khai quân trước khi vội tấn công.',
  },
  'i11.fb.m2': {
    en: 'Keep the target in mind and adapt your moves to the reply.',
    vi: 'Hãy nhớ mục tiêu và điều chỉnh nước đi theo cách đối phương đáp lại.',
  },
  'i11.fb.m3': {
    en: 'Even a valuable piece can be a poor target if it can easily escape.',
    vi: 'Quân có giá trị cao vẫn có thể là mục tiêu khó đánh nếu dễ thoát thân.',
  },
  'i11.fb.target.error': {
    en: 'Name your target and count your attackers. What can your opponent take after your move?',
    vi: 'Xác định mục tiêu rồi đếm số quân đang tấn công. Sau nước bạn đi, đối phương có thể ăn quân nào?',
  },
  'i11.fb.target.key': {
    en: 'Check how the reply changes the attack.',
    vi: 'Xem nước đáp trả làm thay đổi thế tấn công ra sao.',
  },
  'i11.fb.target.purpose': {
    en: 'Count the attackers and guards around your target.',
    vi: 'Đếm số quân tấn công và quân bảo vệ mục tiêu.',
  },
  'i11.p.check': {
    en: 'One point on the checklist is still open. Settle it without losing anything.',
    vi: 'Còn một mục trong bảng kiểm chưa đạt. Hãy hoàn thành mục đó mà không mất quân.',
  },
  'i11.p.line': {
    en: 'Bring up a second piece to attack the same target. After the reply, add another attacker or bring out a Chariot or Horse still at home, without losing anything.',
    vi: 'Đưa quân thứ hai vào đánh cùng mục tiêu. Sau khi đối phương đáp lại, hãy thêm quân tấn công hoặc đưa Xe hay Mã còn ở vị trí ban đầu ra mà không mất quân.',
  },
  'i11.p.second': {
    en: 'Bring up one more piece so two of yours attack the same target, and lose nothing.',
    vi: 'Hãy đưa thêm một quân vào để hai quân cùng đánh một mục tiêu mà không mất quân.',
  },
  'i11.p.weak': {
    en: 'Attack a Soldier that nothing guards, and lose nothing.',
    vi: 'Hãy tấn công một Tốt không có quân bảo vệ mà không mất quân.',
  },
  'i11.r.chariot': {
    en: 'Your Chariot leaves its corner.',
    vi: 'Xe của bạn đã rời góc.',
  },
  'i11.r.cover': {
    en: 'An Advisor or Elephant now covers your General in the centre.',
    vi: 'Sĩ hoặc Tượng đã che cho Tướng ở giữa.',
  },
  'i11.r.hangs': {
    en: 'Your opponent can take a piece at once and you can’t make up the loss.',
    vi: 'Đối phương có thể ăn quân ngay mà bạn không gỡ lại được.',
  },
  'i11.r.horse': {
    en: 'Your Horse comes off the back rank.',
    vi: 'Mã của bạn đã rời hàng cuối.',
  },
  'i11.r.later': {
    en: 'Nothing falls at once, but a few moves later you’re down material for good.',
    vi: 'Bạn chưa mất quân ngay, nhưng vài nước sau sẽ bị thiệt quân mà không gỡ lại được.',
  },
  'i11.r.loses': {
    en: 'You capture or give check, but lose more than you gain.',
    vi: 'Bạn ăn quân hoặc chiếu Tướng nhưng thiệt nhiều hơn lợi.',
  },
  'i11.r.plan.a1d1': {
    en: 'Your Chariot takes a file with no Soldier of yours on it.',
    vi: 'Xe chiếm một lộ không có Tốt bên bạn.',
  },
  'i11.r.plan.a1f1': {
    en: 'Your Chariot takes a file with no Soldier of yours on it.',
    vi: 'Xe chiếm một lộ không có Tốt bên bạn.',
  },
  'i11.r.plan.a8d8': {
    en: 'Your Chariot takes a file with no Soldier of yours on it.',
    vi: 'Xe chiếm một lộ không có Tốt bên bạn.',
  },
  'i11.r.plan.a8f8': {
    en: 'Your Chariot takes a file with no Soldier of yours on it.',
    vi: 'Xe chiếm một lộ không có Tốt bên bạn.',
  },
  'i11.r.plan.c3c4': {
    en: 'Your Soldier makes room for the Horse behind it.',
    vi: 'Tốt mở đường cho Mã phía sau.',
  },
  'i11.r.plan.c6c5': {
    en: 'Your Soldier makes room for the Horse behind it.',
    vi: 'Tốt mở đường cho Mã phía sau.',
  },
  'i11.r.plan.c7d5': {
    en: 'Your Horse reaches the river and eyes Red’s Soldiers.',
    vi: 'Mã lên bờ sông, nhắm vào Tốt Đỏ.',
  },
  'i11.r.plan.c9e7': {
    en: 'Your Elephant covers the centre.',
    vi: 'Tượng che chắn trung lộ.',
  },
  'i11.r.plan.d0e1': {
    en: 'Your Advisor covers the General.',
    vi: 'Sĩ che cho Tướng.',
  },
  'i11.r.plan.d9e8': {
    en: 'Your Advisor covers the General.',
    vi: 'Sĩ che cho Tướng.',
  },
  'i11.r.plan.f0e1': {
    en: 'Your Advisor covers the General.',
    vi: 'Sĩ che cho Tướng.',
  },
  'i11.r.plan.f9e8': {
    en: 'Your Advisor covers the General.',
    vi: 'Sĩ che cho Tướng.',
  },
  'i11.r.plan.g3g4': {
    en: 'Your Soldier makes room for the Horse behind it.',
    vi: 'Tốt mở đường cho Mã phía sau.',
  },
  'i11.r.plan.g7f5': {
    en: 'Your Horse reaches the river and eyes Red’s Soldiers.',
    vi: 'Mã lên bờ sông, nhắm vào Tốt Đỏ.',
  },
  'i11.r.plan.g9e7': {
    en: 'Your Elephant covers the centre.',
    vi: 'Tượng che chắn trung lộ.',
  },
  'i11.r.plan.h0h4': {
    en: 'Your Chariot reaches your bank of the river.',
    vi: 'Xe lên sát bờ sông bên bạn.',
  },
  'i11.r.plan.h7i7': {
    en: 'Your Cannon clears the file for the Chariot behind it.',
    vi: 'Pháo nhường lộ cho Xe phía sau.',
  },
  'i11.r.second': {
    en: 'Two of your pieces now attack the same target.',
    vi: 'Hai quân của bạn đang cùng đánh một mục tiêu.',
  },
  'i11.r.third': {
    en: 'Three of your pieces now attack the same target.',
    vi: 'Ba quân của bạn đang cùng đánh một mục tiêu.',
  },
  'i11.r.trade': {
    en: 'The capture is safe, but the task is still undone.',
    vi: 'Ăn quân như vậy an toàn, nhưng bạn vẫn chưa làm theo yêu cầu.',
  },
  'i11.r.weak': {
    en: 'You attack a Soldier that nothing guards.',
    vi: 'Bạn tấn công một Tốt không có quân bảo vệ.',
  },
  'i11.title': {
    en: 'From opening to middlegame',
    vi: 'Từ khai cuộc đến trung cuộc',
  },
  'i11l1-01.text': {
    en: 'Use this checklist to finish the opening. Both Chariots have left their corners and both Horses the back rank. An Advisor in the middle of the palace or a central Elephant covers the General. Red meets all three, so choose a target.',
    vi: 'Hãy dùng bảng kiểm này để hoàn tất khai cuộc. Hai Xe đã rời góc, hai Mã đã rời hàng cuối. Sĩ ở tâm cung hoặc Tượng ở trung lộ che cho Tướng. Đỏ đã đủ cả ba, giờ hãy chọn mục tiêu.',
  },
  'i11l1-02.text': {
    en: 'Red attacks too soon. C5+4 or R2=5 takes the central Soldier, but Black can take the Cannon or Chariot with H3+5. The Chariot on file 9 is still in its corner and the General lacks cover. Settle those points first.',
    vi: 'Đỏ tấn công quá sớm. P5.4 hoặc X2-5 ăn Tốt đầu, nhưng Đen có thể đi M3.5 ăn lại Pháo hoặc Xe. Xe lộ 9 còn trong góc và Tướng chưa được che chắn. Hãy lo hai việc đó trước.',
  },
  'i11l1-03.a': {
    en: 'Both Chariots are out and the Advisor covers your General, leaving just one Horse to develop.',
    vi: 'Hai Xe đã ra, Sĩ đã che cho Tướng, chỉ còn một Mã chưa ra.',
  },
  'i11l1-03.a.t': {
    en: 'One point remains because the Horse on file 8 is still at home.',
    vi: 'Còn thiếu một mục vì Mã lộ 8 vẫn ở vị trí ban đầu.',
  },
  'i11l1-03.b': {
    en: 'Counting three pieces misses the Horse still on the back rank.',
    vi: 'Chỉ đếm ba quân đã ra thì bạn bỏ sót Mã còn ở hàng cuối.',
  },
  'i11l1-03.b.t': {
    en: 'Three pieces are out, so Red can start attacking now.',
    vi: 'Đỏ đã đưa ba quân ra nên có thể tấn công ngay.',
  },
  'i11l1-03.c': {
    en: 'Both Chariots have already left their corners, so the checklist asks for no further Chariot move.',
    vi: 'Hai Xe đã rời góc nên bảng kiểm không yêu cầu đi Xe thêm nữa.',
  },
  'i11l1-03.c.t': {
    en: 'In every game both Chariots must now move once more.',
    vi: 'Ván nào đến đây Đỏ cũng phải đi mỗi Xe thêm một nước.',
  },
  'i11l1-03.p': {
    en: 'Go through Red’s checklist, looking at both Chariots, both Horses and the Advisor in the middle of the palace. Which statement is right?',
    vi: 'Rà lại bảng kiểm của Đỏ, chú ý đến hai Xe, hai Mã và Sĩ ở tâm cung. Nhận định nào đúng?',
  },
  'i11l1-04.a': {
    en: 'Both Chariots and both Horses are out, and the central Elephant covers your General.',
    vi: 'Hai Xe và hai Mã đã ra, Tượng ở trung lộ che cho Tướng.',
  },
  'i11l1-04.a.t': {
    en: 'All three points are settled, so it’s time to choose a target.',
    vi: 'Đã đủ cả ba mục, giờ là lúc chọn mục tiêu.',
  },
  'i11l1-04.b': {
    en: 'The checklist doesn’t require a move from every piece.',
    vi: 'Bảng kiểm không yêu cầu quân nào cũng phải đi.',
  },
  'i11l1-04.b.t': {
    en: 'Every piece must move once first, including both Cannons.',
    vi: 'Mỗi quân phải đi ít nhất một lần, kể cả hai Pháo.',
  },
  'i11l1-04.c': {
    en: 'The Horses are just one point on the checklist, alongside the Chariots and cover for the General.',
    vi: 'Ngoài mục về Mã, bảng kiểm còn có mục về Xe và mục che chắn cho Tướng.',
  },
  'i11l1-04.c.t': {
    en: 'The Horses alone were enough to attack, so the rest could wait.',
    vi: 'Chỉ hai Mã đã đủ tấn công, các mục khác có thể để sau.',
  },
  'i11l1-04.p': {
    en: 'Go through Black’s checklist, looking at both Chariots, both Horses and the central Elephant. Which statement is right?',
    vi: 'Rà lại bảng kiểm của Đen, chú ý đến hai Xe, hai Mã và Tượng ở trung lộ. Nhận định nào đúng?',
  },
  'i11l1-05.hint': {
    en: 'Which Chariot is still in its corner, and which nearby points can Black’s Cannon reach?',
    vi: 'Xe nào còn ở góc và Pháo Đen có thể đánh tới những điểm nào gần đó?',
  },
  'i11l1-05.key': {
    en: 'H3+4, for example, then you can play R2+6.',
    vi: 'M3.4 chẳng hạn, rồi bạn có thể đi X2.6.',
  },
  'i11l1-05.purpose': {
    en: 'R9+1 brings out your last Chariot beyond the reach of Black’s Cannon.',
    vi: 'X9.1 đưa Xe cuối cùng ra khỏi góc mà vẫn tránh được tầm Pháo Đen.',
  },
  'i11l1-05.tempt': {
    en: 'After R9=8 Black can take your Chariot with C2+7. H7-8 only gets a Cannon back.',
    vi: 'Sau X9-8, Đen có thể đi P2.7 ăn Xe. M7/8 chỉ ăn lại được Pháo.',
  },
  'i11l1-06.hint': {
    en: 'Both Chariots and both Horses are out. What about your General?',
    vi: 'Hai Xe và hai Mã đã ra. Còn Tướng của bạn thì sao?',
  },
  'i11l1-06.key': {
    en: 'E7+9, for example, then you can advance a Soldier with P1+1.',
    vi: 'T7.9 chẳng hạn, rồi bạn có thể tiến Tốt bằng B1.1.',
  },
  'i11l1-06.purpose': {
    en: 'Either Advisor or either Elephant can move to the middle to cover your General.',
    vi: 'Cả hai Sĩ và hai Tượng đều có thể vào giữa để che cho Tướng.',
  },
  'i11l1-06.tempt': {
    en: 'If you rush to attack with R1=2, Red can take your Chariot with C8+6.',
    vi: 'Nếu bạn vội tấn công bằng X1-2, Đỏ có thể đi P8.6 ăn Xe.',
  },
  'i11l1-07.key': {
    en: 'E7+9, for example, then you can advance a Soldier with P1+1.',
    vi: 'T7.9 chẳng hạn, rồi bạn có thể tiến Tốt bằng B1.1.',
  },
  'i11l1-07.purpose': {
    en: 'H2+3 or H2+4 brings your last Horse off the back rank and out of danger.',
    vi: 'M2.3 hoặc M2.4 đưa Mã cuối cùng rời hàng cuối, tránh được Pháo Đỏ.',
  },
  'i11l1-07.tempt': {
    en: 'After R1=4 Red can play C8+7, taking your Horse on file 2 with check.',
    vi: 'Sau X1-4, Đỏ có thể đi P8.7 ăn Mã lộ 2 của bạn, đồng thời chiếu Tướng.',
  },
  'i11l1.title': {
    en: 'Is development finished?',
    vi: 'Đã triển khai quân xong chưa?',
  },
  'i11l2-01.text': {
    en: 'Look for a target that has few or no guards and can’t easily escape. Can two of your pieces attack it? Nothing guards Black’s Soldier on file 3, and a Soldier can’t step back. H7+6 attacks it.',
    vi: 'Hãy tìm mục tiêu khó thoát, có ít hoặc không có quân bảo vệ. Hai quân của bạn có thể cùng đánh nó không? Tốt Đen lộ 3 không có quân bảo vệ và Tốt không thể lùi. M7.6 tấn công Tốt này.',
  },
  'i11l2-02.text': {
    en: 'The most valuable piece can be a poor target. H3+4 attacks the Chariot, but Black can play R4=6 and attack your Horse in turn. Your Horse has to move again. You’ve gained nothing.',
    vi: 'Quân giá trị nhất chưa chắc là mục tiêu tốt nhất. M3.4 đánh Xe, nhưng Đen có thể đi X4-6 vừa tránh vừa đánh lại Mã. Bạn phải đi Mã lần nữa mà chẳng được gì.',
  },
  'i11l2-03.a': {
    en: 'Nothing guards this Soldier and it can’t step back.',
    vi: 'Tốt này không có quân bảo vệ và không thể lùi.',
  },
  'i11l2-03.a.t': {
    en: 'The Soldier on file 3.',
    vi: 'Tốt lộ 3.',
  },
  'i11l2-03.b': {
    en: 'Black’s Elephant guards this Soldier.',
    vi: 'Tượng Đen bảo vệ Tốt này.',
  },
  'i11l2-03.b.t': {
    en: 'The advanced Soldier on file 7.',
    vi: 'Tốt lộ 7 đã tiến lên.',
  },
  'i11l2-03.c': {
    en: 'The Chariot can simply move away.',
    vi: 'Xe có thể đi chỗ khác để tránh.',
  },
  'i11l2-03.c.t': {
    en: 'The Chariot on file 8.',
    vi: 'Xe lộ 8.',
  },
  'i11l2-03.p': {
    en: 'Which marked piece is the best target now?',
    vi: 'Trong các quân được đánh dấu, quân nào là mục tiêu tốt nhất lúc này?',
  },
  'i11l2-04.p': {
    en: 'Tap the Black Soldier that nothing guards.',
    vi: 'Chạm vào Tốt Đen không có quân bảo vệ.',
  },
  'i11l2-04.x': {
    en: 'The Soldier on file 7 has no guard. A Chariot guards the Soldier on file 1, an Elephant guards the one on file 3, and Horses guard the central Soldier and the one on file 9.',
    vi: 'Tốt lộ 7 không có quân bảo vệ. Xe bảo vệ Tốt lộ 1, Tượng bảo vệ Tốt lộ 3, còn Mã bảo vệ Tốt đầu và Tốt lộ 9.',
  },
  'i11l2-05.hint': {
    en: 'Which Black Soldier has no guard, and which of your pieces can reach it?',
    vi: 'Tốt Đen nào không có quân bảo vệ và quân nào của bạn có thể đánh tới đó?',
  },
  'i11l2-05.key': {
    en: 'P3+1, for example, then P7+1 takes that Soldier.',
    vi: 'B3.1 chẳng hạn, rồi bạn đi B7.1 ăn Tốt đó.',
  },
  'i11l2-05.purpose': {
    en: 'H7+6 attacks Black’s Soldier on file 3, the only one without a guard.',
    vi: 'M7.6 đánh Tốt lộ 3, quân Tốt duy nhất của Đen không có quân bảo vệ.',
  },
  'i11l2-05.tempt': {
    en: 'After P7+1 Black can take your Soldier with P3+1 and keep the gain.',
    vi: 'Sau B7.1, Đen có thể đi B3.1 ăn Tốt của bạn mà bạn không ăn lại được.',
  },
  'i11l2-06.hint': {
    en: 'One piece already attacks the central Soldier. Which piece can safely join it?',
    vi: 'Một quân đã đánh Tốt đầu. Quân nào có thể cùng đánh mà vẫn an toàn?',
  },
  'i11l2-06.key': {
    en: 'C5+4, for example, takes a Soldier with check. H7+5 takes the Cannon.',
    vi: 'P5.4 chẳng hạn, Đỏ ăn Tốt và chiếu Tướng. Bạn đi M7.5 ăn Pháo.',
  },
  'i11l2-06.purpose': {
    en: 'C8+4 brings your second Cannon against the central Soldier, which only one Horse guards.',
    vi: 'P8.4 đưa Pháo thứ hai vào đánh Tốt đầu chỉ có một Mã bảo vệ.',
  },
  'i11l2-06.tempt': {
    en: 'After H7+6 Red can play C8=5, taking a Soldier with check.',
    vi: 'Sau M7.6, Đỏ có thể đi P8-5 ăn Tốt và chiếu Tướng.',
  },
  'i11l2-07.key': {
    en: 'R2+9, for example, takes your Chariot. H7-8 takes the other Chariot in return.',
    vi: 'X2.9 chẳng hạn, Đỏ ăn Xe của bạn. Bạn đi M7/8 ăn lại Xe.',
  },
  'i11l2-07.purpose': {
    en: 'C2+4 targets Red’s Soldier on file 3, which has no guard.',
    vi: 'P2.4 nhắm vào Tốt Đỏ lộ 3 không có quân bảo vệ.',
  },
  'i11l2-07.tempt': {
    en: 'After P3+1 Red can trade Chariots with R2+9 H7-8 and then take your Soldier with P7+1.',
    vi: 'Sau B3.1, Đỏ có thể đổi Xe qua X2.9 M7/8 rồi ăn Tốt của bạn bằng B7.1.',
  },
  'i11l2.title': {
    en: 'Choosing a target',
    vi: 'Chọn mục tiêu',
  },
  'i11l3-01.text': {
    en: 'Your Cannon attacks the central Soldier. Two Horses guard it. If either Horse moves away, count the guards again. R6+5 or H7+6 adds a second attacker.',
    vi: 'Pháo của bạn đang đánh Tốt đầu. Hai Mã bảo vệ Tốt này. Nếu một trong hai Mã rời đi, hãy đếm lại số quân bảo vệ. X6.5 hoặc M7.6 đưa quân thứ hai vào đánh.',
  },
  'i11l3-02.text': {
    en: 'Keep the target and adapt your moves. Black just played H7+6. If you also play H7+6, Black can take your Horse with H6+4. R2+6 or C8+4 attacks the same central Soldier.',
    vi: 'Giữ mục tiêu nhưng linh hoạt đổi nước đi. Đen vừa đi M7.6. Nếu bạn cũng đi M7.6, Đen có thể ăn Mã bằng M6.4. X2.6 hoặc P8.4 vẫn đánh được Tốt đầu.',
  },
  'i11l3-03.a8d8': {
    en: 'Black’s Chariot takes the open file 4.',
    vi: 'Xe Đen chiếm lộ 4 đang trống.',
  },
  'i11l3-03.b7b3': {
    en: 'Black’s Cannon crosses the river.',
    vi: 'Pháo Đen qua sông.',
  },
  'i11l3-03.c6c5': {
    en: 'Black advances the Soldier on file 3 to attack yours.',
    vi: 'Đen tiến Tốt lộ 3 để đánh Tốt của bạn.',
  },
  'i11l3-03.done': {
    en: 'Three of your pieces now attack the same target.',
    vi: 'Ba quân của bạn đang cùng đánh một mục tiêu.',
  },
  'i11l3-03.g7f5': {
    en: 'Black’s Horse comes to the river.',
    vi: 'Mã Đen lên bờ sông.',
  },
  'i11l3-03.hint': {
    en: 'Your Cannon already attacks the Soldier. Which other piece can move into range?',
    vi: 'Pháo của bạn đã đánh Tốt này. Quân nào khác có thể vào tầm tấn công?',
  },
  'i11l3-03.hint2': {
    en: 'Which piece can still join the attack? Is it safe to move there now?',
    vi: 'Quân nào còn có thể tham gia tấn công? Đi đến đó lúc này có an toàn không?',
  },
  'i11l3-03.key': {
    en: 'Black’s reply determines which piece can safely join as the third attacker. For example, if you start with C8+4 and Black replies R1=4, bring in your Chariot with R2+6.',
    vi: 'Tùy nước đáp của Đen, bạn chọn quân thứ ba có thể vào đánh an toàn. Chẳng hạn, nếu bạn đi P8.4 và Đen đáp X1-4, hãy đưa Xe vào bằng X2.6.',
  },
  'i11l3-03.p': {
    en: 'Your target is the central Soldier. Add a second attacker, then a third after Black replies.',
    vi: 'Mục tiêu là Tốt đầu. Đưa quân thứ hai vào đánh, rồi thêm quân thứ ba sau khi Đen đáp lại.',
  },
  'i11l3-03.purpose': {
    en: 'Your Cannon already attacks the central Soldier. Your Chariot (R2+6), other Cannon (C8+4) or Horse (H7+6) can join it.',
    vi: 'Pháo của bạn đang đánh Tốt đầu. Bạn có thể đưa Xe (X2.6), Pháo còn lại (P8.4) hoặc Mã (M7.6) vào cùng đánh.',
  },
  'i11l3-03.tempt': {
    en: 'C5+4 takes the Soldier with check, but Black can take your Cannon with H3+5.',
    vi: 'P5.4 ăn Tốt và chiếu Tướng, nhưng Đen có thể đi M3.5 ăn lại Pháo.',
  },
  'i11l3-04.a': {
    en: 'H7+6 adds your Horse. If Black takes a Soldier with C2=7, you can take one with H6+7.',
    vi: 'M7.6 đưa Mã vào đánh. Nếu Đen đi P2-7 ăn Tốt, bạn có thể đi M6.7 ăn Tốt.',
  },
  'i11l3-04.b': {
    en: 'After R2+6 Black can take a Soldier with C2=7 and stay a Soldier ahead even after the Chariot trade.',
    vi: 'Sau X2.6, Đen có thể ăn Tốt bằng P2-7 và vẫn hơn một Tốt sau khi đổi Xe.',
  },
  'i11l3-04.c': {
    en: 'C5+4 takes the Soldier with check, but Black can take your Cannon with H3+5.',
    vi: 'P5.4 ăn Tốt và chiếu Tướng, nhưng Đen có thể đi M3.5 ăn lại Pháo.',
  },
  'i11l3-04.p': {
    en: 'Your Cannon attacks the central Soldier and Black’s Cannon just crossed the river. Which move adds a second attacker against that Soldier without losing anything?',
    vi: 'Pháo của bạn đang đánh Tốt đầu và Pháo Đen vừa qua sông. Nước nào đưa quân thứ hai vào đánh Tốt đó mà không mất quân?',
  },
  'i11l3-05.hint': {
    en: 'Black’s Chariot faces your right Chariot on an open file. Which other piece can join the attack?',
    vi: 'Xe Đen đối mặt với Xe cánh phải của bạn trên lộ trống. Quân nào khác có thể cùng tấn công?',
  },
  'i11l3-05.key': {
    en: 'R8+9, for example, takes your Chariot. H3-2 takes Black’s Chariot in return.',
    vi: 'X8.9 chẳng hạn, Đen ăn Xe của bạn. Bạn đi M3/2 ăn lại Xe.',
  },
  'i11l3-05.purpose': {
    en: 'H7+6 lets your Horse join the Cannon against the central Soldier while your Chariot stays put.',
    vi: 'M7.6 đưa Mã vào cùng Pháo đánh Tốt đầu mà vẫn giữ Xe tại chỗ.',
  },
  'i11l3-05.tempt': {
    en: 'After R2+6 Black can take your Chariot outright with R8+3.',
    vi: 'Sau X2.6, Đen có thể đi X8.3 ăn không Xe của bạn.',
  },
  'i11l3-06.hint': {
    en: 'Black’s Soldier on file 3 has advanced and can take yours on file 7. Which piece can join from the other wing?',
    vi: 'Tốt Đen lộ 3 đã tiến lên và có thể ăn Tốt lộ 7 của bạn. Quân nào ở cánh kia có thể cùng đánh?',
  },
  'i11l3-06.key': {
    en: 'P3+1, for example, takes your Soldier. R2=1 takes Black’s Soldier on file 9.',
    vi: 'B3.1 chẳng hạn, Đen ăn Tốt của bạn. Bạn đi X2-1 ăn Tốt Đen lộ 9.',
  },
  'i11l3-06.purpose': {
    en: 'R2+6 adds your Chariot to the attack on the central Soldier and also threatens Black’s Soldier on file 9.',
    vi: 'X2.6 đưa Xe vào đánh Tốt đầu, đồng thời dọa ăn Tốt Đen lộ 9.',
  },
  'i11l3-06.tempt': {
    en: 'After H7+6 Black can take your Soldier with P3+1. For example, after R9=7 Black takes your Horse with P3=4.',
    vi: 'Sau M7.6, Đen có thể đi B3.1 ăn Tốt. Chẳng hạn, nếu bạn đi X9-7, Đen đi B3-4 ăn Mã.',
  },
  'i11l3-07.key': {
    en: 'H6+7, for example, takes a Soldier. If you started with C8+4, you can now take the central Soldier with C5+4.',
    vi: 'M6.7 chẳng hạn, Đen ăn Tốt. Nếu đã đi P8.4, giờ bạn có thể ăn Tốt đầu bằng P5.4.',
  },
  'i11l3-07.purpose': {
    en: 'C8+4 or H7+6 brings a second attacker against the central Soldier, which just one Horse guards.',
    vi: 'P8.4 hoặc M7.6 đưa quân thứ hai vào đánh Tốt đầu chỉ có một Mã bảo vệ.',
  },
  'i11l3-07.tempt': {
    en: 'After R6+5 Black can retreat the Horse with H6-4 and take your Chariot.',
    vi: 'Sau X6.5, Đen có thể lùi Mã ăn Xe bằng M6/4.',
  },
  'i11l3.title': {
    en: 'Into the middlegame as Red',
    vi: 'Cầm Đỏ vào trung cuộc',
  },
  'i11l4-01.text': {
    en: 'Your Horse at the river attacks two Soldiers at once. C2+4 aims at Red’s Soldier on file 3 and C8+4 at the central Soldier. Choose one target and bring the second attacker there.',
    vi: 'Mã bên bờ sông đang đánh hai Tốt cùng lúc. P2.4 nhắm vào Tốt Đỏ lộ 3, còn P8.4 nhắm vào Tốt đầu. Chọn một mục tiêu rồi đưa quân thứ hai vào đánh.',
  },
  'i11l4-02.text': {
    en: 'H6+5 takes the central Soldier, but two Horses guard it and either can take back. One attacker isn’t enough. Try C8+4 to add a second attacker or R1+1 to bring out your Chariot.',
    vi: 'M6.5 ăn Tốt đầu, nhưng cả hai Mã bảo vệ Tốt này đều có thể ăn lại. Một quân tấn công chưa đủ. Hãy thử P8.4 để thêm quân tấn công hoặc X1.1 để đưa Xe ra khỏi góc.',
  },
  'i11l4-03.b2b6': {
    en: 'Red’s Cannon crosses the river.',
    vi: 'Pháo Đỏ qua sông.',
  },
  'i11l4-03.c2b4': {
    en: 'Red’s Horse reaches the river.',
    vi: 'Mã Đỏ lên bờ sông.',
  },
  'i11l4-03.done': {
    en: 'Two pieces attack one target, and you’ve brought another piece into play.',
    vi: 'Hai quân cùng đánh một mục tiêu và bạn đã đưa thêm một quân vào cuộc.',
  },
  'i11l4-03.hint': {
    en: 'Which Cannon can aim at a Soldier your Horse already attacks?',
    vi: 'Pháo nào có thể nhắm vào một Tốt mà Mã đang đánh?',
  },
  'i11l4-03.hint2': {
    en: 'Which of your pieces still has no part in the play?',
    vi: 'Quân nào của bạn vẫn chưa tham gia vào thế trận?',
  },
  'i11l4-03.key': {
    en: 'H7+8 after C2+4, for example, lets you continue with C8+4. If you start with C8+4 and Red replies C8+4, try R1+1.',
    vi: 'M7.8 sau P2.4 chẳng hạn, bạn có thể đi tiếp P8.4. Nếu bạn đi P8.4 và Đỏ cũng đáp P8.4, hãy thử X1.1.',
  },
  'i11l4-03.p': {
    en: 'Your Horse attacks two Soldiers. Add a second attacker, then after Red replies, add another attacker or bring out your last Chariot.',
    vi: 'Mã của bạn đang đánh hai Tốt. Đưa quân thứ hai vào đánh, rồi sau khi Đỏ đáp lại, hãy thêm quân tấn công hoặc đưa Xe cuối cùng ra.',
  },
  'i11l4-03.purpose': {
    en: 'Each Cannon can join your Horse against one Soldier. C2+4 targets Red’s Soldier on file 3 and C8+4 targets the central Soldier.',
    vi: 'Mỗi Pháo có thể cùng Mã đánh một Tốt. P2.4 nhắm vào Tốt Đỏ lộ 3, còn P8.4 nhắm vào Tốt đầu.',
  },
  'i11l4-03.tempt': {
    en: 'After P7+1 Red can take your Soldier with P3+1 and keep the gain.',
    vi: 'Sau B7.1, Đỏ có thể đi B3.1 ăn Tốt mà bạn không ăn lại được.',
  },
  'i11l4-04.a': {
    en: 'C2+4 lets your Cannon join your Horse against Red’s central Soldier.',
    vi: 'P2.4 đưa Pháo vào cùng Mã đánh Tốt đầu của Đỏ.',
  },
  'i11l4-04.b': {
    en: 'C8=7 lets your Cannon and Horse attack Red’s Soldier on file 3 together, but it opens file 8. Red can take your Chariot with R2+3.',
    vi: 'P8-7 đưa Pháo vào cùng Mã đánh Tốt Đỏ lộ 3 nhưng để trống lộ 8. Đỏ có thể đi X2.3 ăn Xe của bạn.',
  },
  'i11l4-04.c': {
    en: 'H6+5 takes the central Soldier, but Red can take your Horse with H7+5.',
    vi: 'M6.5 ăn Tốt đầu, nhưng Đỏ có thể đi M7.5 ăn lại Mã.',
  },
  'i11l4-04.p': {
    en: 'Your Horse attacks two Soldiers and Red just advanced a Chariot. Which move adds a second attacker against one of those Soldiers without losing anything?',
    vi: 'Mã của bạn đang đánh hai Tốt và Đỏ vừa tiến Xe. Nước nào đưa quân thứ hai vào đánh một trong hai Tốt đó mà không mất quân?',
  },
  'i11l4-05.hint': {
    en: 'Red’s Cannon blocks your Cannon on file 2. Which Soldier can your other Cannon aim at?',
    vi: 'Pháo Đỏ chặn đường Pháo lộ 2 của bạn. Pháo còn lại có thể nhắm vào Tốt nào?',
  },
  'i11l4-05.key': {
    en: 'C8-3, for example, then you can pull your Cannon back with C8-1.',
    vi: 'P8/3 chẳng hạn, rồi bạn có thể lùi Pháo bằng P8/1.',
  },
  'i11l4-05.purpose': {
    en: 'C8+4 lets your Cannon join your Horse against the central Soldier.',
    vi: 'P8.4 đưa Pháo vào cùng Mã đánh Tốt đầu.',
  },
  'i11l4-05.tempt': {
    en: 'After P7+1 Red can take your Soldier with P3+1 and keep the gain.',
    vi: 'Sau B7.1, Đỏ có thể đi B3.1 ăn Tốt mà bạn không ăn lại được.',
  },
  'i11l4-06.hint': {
    en: 'Your Soldier on file 3 already attacks a Soldier. Which piece can aim at the same target along that file?',
    vi: 'Tốt lộ 3 của bạn đang đánh một Tốt Đỏ. Quân nào có thể nhắm vào cùng mục tiêu dọc theo lộ đó?',
  },
  'i11l4-06.key': {
    en: 'H7+6, for example, then C3+3 takes the Soldier.',
    vi: 'M7.6 chẳng hạn, rồi bạn đi P3.3 ăn Tốt.',
  },
  'i11l4-06.purpose': {
    en: 'C2=3 uses your Soldier as a screen so both pieces attack Red’s Soldier on file 7.',
    vi: 'P2-3 dùng Tốt của bạn làm ngòi để cả Pháo và Tốt cùng đánh Tốt Đỏ lộ 7.',
  },
  'i11l4-06.tempt': {
    en: 'After H7+8 Red can take a Soldier with check by playing C5+4. For example, after E5-7 Red takes your Horse with R2-1.',
    vi: 'Sau M7.8, Đỏ có thể đi P5.4 ăn Tốt và chiếu Tướng. Chẳng hạn, nếu bạn đi T5/7, Đỏ đi X2/1 ăn Mã.',
  },
  'i11l4-07.key': {
    en: 'R2=4, for example, then P7+1 takes Red’s Soldier.',
    vi: 'X2-4 chẳng hạn, rồi bạn đi B7.1 ăn Tốt Đỏ.',
  },
  'i11l4-07.purpose': {
    en: 'P7+1 brings your Soldier up to help your Horse attack Red’s Soldier on file 3.',
    vi: 'B7.1 đưa Tốt lên cùng Mã đánh Tốt Đỏ lộ 3.',
  },
  'i11l4-07.tempt': {
    en: 'After C8=7 Red can take your Chariot with check by playing R2+3.',
    vi: 'Sau P8-7, Đỏ có thể đi X2.3 ăn Xe và chiếu Tướng.',
  },
  'i11l4.title': {
    en: 'Into the middlegame as Black',
    vi: 'Cầm Đen vào trung cuộc',
  },

  // ---------- New course: a03 "Improving poorly placed pieces" + interleaved i01 / b08 check items (S2.16) ----------
  'a03.title': {
    en: 'Improving poorly placed pieces',
    vi: 'Cải thiện quân đứng kém',
  },
  'a03.desc': {
    en: 'Find your worst-placed piece and give it a better square before you attack.',
    vi: 'Tìm quân đứng kém nhất của bạn và đưa nó đến chỗ tốt hơn trước khi tấn công.',
  },
  'a03l1.title': {
    en: 'The worst piece',
    vi: 'Quân đứng kém nhất',
  },
  'a03l2.title': {
    en: 'Routes',
    vi: 'Đường đi của quân',
  },
  'a03l3.title': {
    en: 'Improve instead of attack',
    vi: 'Cải thiện thay vì tấn công',
  },
  'a03-g1.p.black': {
    en: 'Black to move. Over the next three moves, give your worst-placed piece real scope, then free your next poorly placed piece. Keep everything safe.',
    vi: 'Đen đi. Trong ba nước tới, hãy giúp quân đứng kém nhất thật sự hoạt động, rồi giải phóng quân đứng kém tiếp theo. Giữ an toàn cho mọi quân.',
  },
  'a03-g1.r.route': {
    en: 'Starts the route: your worst-placed piece gains several moves, and nothing is lost.',
    vi: 'Bắt đầu đường đi: quân đứng kém nhất có thêm nhiều nước đi, và không mất gì.',
  },
  'a03-g1.done': {
    en: 'Your worst-placed piece has real scope now, the next one has more room too, and nothing was lost on the way.',
    vi: 'Quân đứng kém nhất giờ đã thật sự hoạt động, quân kế tiếp cũng có thêm chỗ, và không mất gì trên đường đi.',
  },
  'a03.ss.p': {
    en: 'Count how many moves each of your Chariots, Horses and Cannons has. Tap the one that is placed worst.',
    vi: 'Hãy đếm số nước đi của từng Xe, Mã và Pháo của bạn. Chạm vào quân đứng kém nhất.',
  },
  'a03.n.ss.red': {
    en: 'Red to move. Tap Red’s worst-placed piece.',
    vi: 'Đỏ đi. Chạm vào quân đứng kém nhất của Đỏ.',
  },
  'a03.n.ss.black': {
    en: 'Black to move. Tap Black’s worst-placed piece.',
    vi: 'Đen đi. Chạm vào quân đứng kém nhất của Đen.',
  },
  'a03.n.red': {
    en: 'Red to move. Play the best move.',
    vi: 'Đỏ đi. Hãy đi nước tốt nhất.',
  },
  'a03.n.black': {
    en: 'Black to move. Play the best move.',
    vi: 'Đen đi. Hãy đi nước tốt nhất.',
  },
  'a03.d.p1': {
    en: 'One of your pieces has almost no moves. Find a safe move that gives it more.',
    vi: 'Một quân của bạn gần như không có nước đi. Hãy tìm một nước an toàn giúp nó có thêm nước đi.',
  },
  'a03.d.p0': {
    en: 'Your move. Improve your position without losing material.',
    vi: 'Đến lượt bạn. Hãy cải thiện thế cờ mà không mất quân.',
  },
  'a03.d.p3': {
    en: 'An attacking move looks tempting here. Look for the move that really improves your position.',
    vi: 'Ở đây có một nước tấn công trông hấp dẫn. Hãy tìm nước thật sự cải thiện thế cờ.',
  },
  'a03.r.small': {
    en: 'This moves your worst piece, but it still has few moves afterwards: it is not well placed yet.',
    vi: 'Nước này có di chuyển quân đứng kém nhất, nhưng sau đó nó vẫn có ít nước đi: nó vẫn chưa đứng tốt.',
  },
  'a03.r.decoycheck': {
    en: 'This check looks active, but your opponent answers it and wins material.',
    vi: 'Nước chiếu này trông tích cực, nhưng đối phương đỡ được và ăn được quân.',
  },
  'a03.r.decoycapture': {
    en: 'This capture looks attractive, but your opponent wins back more than you take.',
    vi: 'Nước ăn quân này trông hấp dẫn, nhưng đối phương ăn lại nhiều hơn.',
  },
  'a03.r.trade': {
    en: 'An even trade at best, and your worst piece stays where it is.',
    vi: 'Cùng lắm là đổi ngang, và quân đứng kém nhất vẫn ở chỗ cũ.',
  },
  'a03.r.win': {
    en: 'This wins material by force, so it is a good answer too, even though it is not the improving plan.',
    vi: 'Nước này ăn được quân một cách bắt buộc, nên cũng là một nước tốt, dù không phải kế hoạch cải thiện quân.',
  },
  'a03.l.win': {
    en: 'That wins material by force: a good answer, and the exercise ends here.',
    vi: 'Nước đó ăn được quân một cách bắt buộc: một nước tốt, và bài tập kết thúc ở đây.',
  },
  'a03.r.drop': {
    en: 'This would improve a piece, but it leaves material for your opponent to win.',
    vi: 'Nước này cải thiện một quân, nhưng để đối phương ăn được quân.',
  },
  'a03.r.check': {
    en: 'A check that wins nothing, and your worst piece stays where it is.',
    vi: 'Nước chiếu không được gì, và quân đứng kém nhất vẫn ở chỗ cũ.',
  },
  'a03.l.p1': {
    en: 'Your worst piece needs a route. Improve it now, then keep improving after your opponent’s reply.',
    vi: 'Quân đứng kém nhất của bạn cần một đường đi. Hãy cải thiện nó ngay, rồi tiếp tục cải thiện sau nước đáp của đối phương.',
  },
  'a03.l.p0': {
    en: 'Your move. Improve your position over the next two moves without losing material.',
    vi: 'Đến lượt bạn. Hãy cải thiện thế cờ trong hai nước tới mà không mất quân.',
  },
  'a03.l.hint2': {
    en: 'Which of your pieces now has the fewest moves?',
    vi: 'Giờ quân nào của bạn có ít nước đi nhất?',
  },
  'a03.l.reply': {
    en: 'Your opponent answers with a safe move.',
    vi: 'Đối phương đáp bằng một nước an toàn.',
  },
  'a03.l.done': {
    en: 'Two improving moves in a row, and you lost nothing on the way.',
    vi: 'Hai nước cải thiện liên tiếp, và bạn không mất gì trên đường đi.',
  },
  'a03.l.early': {
    en: 'A good improving move that loses nothing.',
    vi: 'Một nước cải thiện tốt mà không mất gì.',
  },
  'a03l1-01.text': {
    en: 'The marked points are all the moves of your Horse on file 5: only 2. It has a piece on its leg, while your other Chariots, Horses and Cannons have at least 5 moves each. Before you look for an attack, ask which piece is doing the least.',
    vi: 'Các điểm được đánh dấu là mọi nước đi của Mã ở cột 5 của bạn: chỉ 2. Nó đang bị cản chân, trong khi các Xe, Mã, Pháo khác của bạn có ít nhất 5 nước mỗi quân. Trước khi tìm nước tấn công, hãy hỏi quân nào đang làm ít việc nhất.',
  },
  'a03l1-02.x': {
    en: 'Your Horse on file 3 has a piece on its leg: it has only 2 moves, fewer than any of your other Chariots, Horses and Cannons (the next has 5).',
    vi: 'Mã ở cột 3 của bạn đang bị cản chân: nó chỉ có 2 nước đi, ít hơn mọi Xe, Mã, Pháo khác của bạn (quân kế tiếp có 5).',
  },
  'a03l1-03.r.free': {
    en: 'Your Horse on file 7 gets at least 2 more moves this way (it had 1), and nothing is lost.',
    vi: 'Mã ở cột 7 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 1), và không mất gì.',
  },
  'a03l1-03.tempt': {
    en: 'R2+5 looks active, but after R8+3 your opponent wins material. Freeing your Horse on file 7 is the better plan.',
    vi: 'X2.5 trông tích cực, nhưng sau X8.3 đối phương ăn được quân. Giải phóng Mã ở cột 7 của bạn là kế hoạch tốt hơn.',
  },
  'a03l1-03.hint': {
    en: 'Count the moves of each Chariot, Horse and Cannon: your Horse on file 7 has the fewest.',
    vi: 'Hãy đếm nước đi của từng Xe, Mã, Pháo: Mã ở cột 7 của bạn có ít nhất.',
  },
  'a03l1-03.purpose': {
    en: 'Your Horse on file 7 has a piece on its leg and had only 1 moves. C7=8, C7=9, H7+5, P7+1 give it real scope without losing anything.',
    vi: 'Mã ở cột 7 của bạn đang bị cản chân và chỉ có 1 nước đi. P7-8, P7-9, M7.5, B7.1 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03l1-03.key': {
    en: 'After H7+5, your opponent\'s best reply by the engine is R8+8; it wins nothing.',
    vi: 'Sau M7.5, nước đáp tốt nhất của đối phương theo máy là X8.8; nó không ăn được gì.',
  },
  'a03l1-03.error': {
    en: 'That move leaves your Horse on file 7 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 7 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03l1-04.r.free': {
    en: 'Your Horse on file 6 gets at least 2 more moves this way (it had 1), and nothing is lost.',
    vi: 'Mã ở cột 6 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 1), và không mất gì.',
  },
  'a03l1-04.tempt': {
    en: 'R3=4 looks active, but after R6-1 your opponent wins material. Freeing your Horse on file 6 is the better plan.',
    vi: 'X3-4 trông tích cực, nhưng sau X6/1 đối phương ăn được quân. Giải phóng Mã ở cột 6 của bạn là kế hoạch tốt hơn.',
  },
  'a03l1-04.purpose': {
    en: 'Your Horse on file 6 has a piece on its leg and had only 1 moves. R7-1, R7+1 give it real scope without losing anything.',
    vi: 'Mã ở cột 6 của bạn đang bị cản chân và chỉ có 1 nước đi. X7/1, X7.1 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03l1-04.key': {
    en: 'After R7-1, your opponent\'s best reply by the engine is R6-1; it wins nothing.',
    vi: 'Sau X7/1, nước đáp tốt nhất của đối phương theo máy là X6/1; nó không ăn được gì.',
  },
  'a03l1-04.error': {
    en: 'That move leaves your Horse on file 6 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 6 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03l1-05.r.free': {
    en: 'Your Cannon on file 9 gets at least 3 more moves this way (it had 1), and nothing is lost.',
    vi: 'Pháo ở cột 9 của bạn có thêm ít nhất 3 nước đi theo cách này (trước đó chỉ có 1), và không mất gì.',
  },
  'a03l1-05.tempt': {
    en: 'R2+8 looks active, but after R9=8 your opponent wins material. Freeing your Cannon on file 9 is the better plan.',
    vi: 'X2.8 trông tích cực, nhưng sau X9-8 đối phương ăn được quân. Giải phóng Pháo ở cột 9 của bạn là kế hoạch tốt hơn.',
  },
  'a03l1-05.purpose': {
    en: 'Your Cannon on file 9 is hemmed in where it stands and had only 1 moves. C9=8, H9+8, H9+7 give it real scope without losing anything.',
    vi: 'Pháo ở cột 9 của bạn đang bị bó buộc ở chỗ đứng và chỉ có 1 nước đi. P9-8, M9.8, M9.7 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03l1-05.key': {
    en: 'After C9=8, your opponent\'s best reply by the engine is C6-1; it wins nothing.',
    vi: 'Sau P9-8, nước đáp tốt nhất của đối phương theo máy là P6/1; nó không ăn được gì.',
  },
  'a03l1-05.error': {
    en: 'That move leaves your Cannon on file 9 with few moves, or it loses material. A Cannon needs open lines: give it a free file or rank, or move the piece that hems it in, without losing anything.',
    vi: 'Nước đó để Pháo ở cột 9 của bạn vẫn ít nước đi, hoặc bị mất quân. Pháo cần đường thông thoáng: cho nó một cột hoặc hàng trống, hoặc dời quân đang bó buộc nó, mà không mất gì.',
  },
  'a03l1-06.r.free': {
    en: 'Your Horse on file 1 gets at least 2 more moves this way (it had 2), and nothing is lost.',
    vi: 'Mã ở cột 1 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'a03l1-06.tempt': {
    en: 'C6=7 looks active, but after C7=4 your opponent wins material. Freeing your Horse on file 1 is the better plan.',
    vi: 'P6-7 trông tích cực, nhưng sau P7-4 đối phương ăn được quân. Giải phóng Mã ở cột 1 của bạn là kế hoạch tốt hơn.',
  },
  'a03l1-06.purpose': {
    en: 'Your Horse on file 1 has a piece on its leg and had only 2 moves. H1+2, H1-3 give it real scope without losing anything.',
    vi: 'Mã ở cột 1 của bạn đang bị cản chân và chỉ có 2 nước đi. M1.2, M1/3 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03l1-06.key': {
    en: 'After H1+2, your opponent\'s best reply by the engine is C3=4; it wins nothing.',
    vi: 'Sau M1.2, nước đáp tốt nhất của đối phương theo máy là P3-4; nó không ăn được gì.',
  },
  'a03l1-06.error': {
    en: 'That move leaves your Horse on file 1 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 1 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03l2-01.text': {
    en: 'Your Horse on file 3 has moved before, yet it has only 1 moves (marked): a piece is not well placed just because it has moved. Plan a route of two or three moves that gives it real scope.',
    vi: 'Mã ở cột 3 của bạn đã từng di chuyển, nhưng vẫn chỉ có 1 nước đi (được đánh dấu): một quân không phải đã đứng tốt chỉ vì nó đã di chuyển. Hãy tính một đường đi hai, ba nước giúp nó thật sự hoạt động.',
  },
  'a03l2-02.r.free': {
    en: 'Your Horse on file 3 gets at least 2 more moves this way (it had 1), and nothing is lost.',
    vi: 'Mã ở cột 3 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 1), và không mất gì.',
  },
  'a03l2-02.tempt': {
    en: 'R8+7 looks active, but after C6=2 your opponent wins material. Freeing your Horse on file 3 is the better plan.',
    vi: 'X8.7 trông tích cực, nhưng sau P6-2 đối phương ăn được quân. Giải phóng Mã ở cột 3 của bạn là kế hoạch tốt hơn.',
  },
  'a03l2-02.n1.r.free': {
    en: 'Your Horse on file 3 gets at least 2 more moves this way (it had 3), and nothing is lost.',
    vi: 'Mã ở cột 3 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 3), và không mất gì.',
  },
  'a03l2-02.n1.tempt': {
    en: 'R8+7 looks active, but after C6=2 your opponent wins material. Freeing your Horse on file 3 is the better plan.',
    vi: 'X8.7 trông tích cực, nhưng sau P6-2 đối phương ăn được quân. Giải phóng Mã ở cột 3 của bạn là kế hoạch tốt hơn.',
  },
  'a03l2-02.n2.r.free': {
    en: 'Your Horse on file 4 gets at least 2 more moves this way (it had 5), and nothing is lost.',
    vi: 'Mã ở cột 4 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 5), và không mất gì.',
  },
  'a03l2-02.n2.tempt': {
    en: 'R8+7 looks active, but after C6=2 your opponent wins material. Freeing your Horse on file 4 is the better plan.',
    vi: 'X8.7 trông tích cực, nhưng sau P6-2 đối phương ăn được quân. Giải phóng Mã ở cột 4 của bạn là kế hoạch tốt hơn.',
  },
  'a03l2-02.hint': {
    en: 'Which piece has the fewest moves? Start its route.',
    vi: 'Quân nào có ít nước đi nhất? Hãy bắt đầu đường đi của nó.',
  },
  'a03l2-02.purpose': {
    en: 'Your Horse on file 3 has a piece on its leg and had only 1 moves. H3-5, P3+1 give it real scope without losing anything.',
    vi: 'Mã ở cột 3 của bạn đang bị cản chân và chỉ có 1 nước đi. M3/5, B3.1 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03l2-02.key': {
    en: 'After H3-5, your opponent\'s best reply by the engine is P9+1; it wins nothing.',
    vi: 'Sau M3/5, nước đáp tốt nhất của đối phương theo máy là B9.1; nó không ăn được gì.',
  },
  'a03l2-02.error': {
    en: 'That move leaves your Horse on file 3 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 3 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03l2-03.r.free': {
    en: 'Your Horse on file 2 gets at least 2 more moves this way (it had 1), and nothing is lost.',
    vi: 'Mã ở cột 2 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 1), và không mất gì.',
  },
  'a03l2-03.tempt': {
    en: 'C3=5 looks active, but after H7+5 your opponent wins material. Freeing your Horse on file 2 is the better plan.',
    vi: 'P3-5 trông tích cực, nhưng sau M7.5 đối phương ăn được quân. Giải phóng Mã ở cột 2 của bạn là kế hoạch tốt hơn.',
  },
  'a03l2-03.n1.r.free': {
    en: 'Your Horse on file 3 gets at least 2 more moves this way (it had 5), and nothing is lost.',
    vi: 'Mã ở cột 3 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 5), và không mất gì.',
  },
  'a03l2-03.n1.tempt': {
    en: 'C3=5 looks active, but after H7+5 your opponent wins material. Freeing your Horse on file 3 is the better plan.',
    vi: 'P3-5 trông tích cực, nhưng sau M7.5 đối phương ăn được quân. Giải phóng Mã ở cột 3 của bạn là kế hoạch tốt hơn.',
  },
  'a03l2-03.hint': {
    en: 'Which piece has the fewest moves? Start its route.',
    vi: 'Quân nào có ít nước đi nhất? Hãy bắt đầu đường đi của nó.',
  },
  'a03l2-03.purpose': {
    en: 'Your Horse on file 2 has a piece on its leg and had only 1 moves. H2-3, P3+1 give it real scope without losing anything.',
    vi: 'Mã ở cột 2 của bạn đang bị cản chân và chỉ có 1 nước đi. M2/3, B3.1 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03l2-03.key': {
    en: 'After H2-3, your opponent\'s best reply by the engine is R8=9; it wins nothing.',
    vi: 'Sau M2/3, nước đáp tốt nhất của đối phương theo máy là X8-9; nó không ăn được gì.',
  },
  'a03l2-03.error': {
    en: 'That move leaves your Horse on file 2 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 2 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03l2-04.r.free': {
    en: 'Your Cannon on file 6 gets at least 3 more moves this way (it had 2), and nothing is lost.',
    vi: 'Pháo ở cột 6 của bạn có thêm ít nhất 3 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'a03l2-04.tempt': {
    en: 'R4+8 looks active, but after K5=6 your opponent wins material. Freeing your Cannon on file 6 is the better plan.',
    vi: 'X4.8 trông tích cực, nhưng sau Tg5-6 đối phương ăn được quân. Giải phóng Pháo ở cột 6 của bạn là kế hoạch tốt hơn.',
  },
  'a03l2-04.n1.r.free': {
    en: 'Your Cannon on file 6 gets at least 4 more moves this way (it had 8), and nothing is lost.',
    vi: 'Pháo ở cột 6 của bạn có thêm ít nhất 4 nước đi theo cách này (trước đó chỉ có 8), và không mất gì.',
  },
  'a03l2-04.n1.tempt': {
    en: 'R4+8 looks active, but after K5=6 your opponent wins material. Freeing your Cannon on file 6 is the better plan.',
    vi: 'X4.8 trông tích cực, nhưng sau Tg5-6 đối phương ăn được quân. Giải phóng Pháo ở cột 6 của bạn là kế hoạch tốt hơn.',
  },
  'a03l2-04.n2.r.free': {
    en: 'Your Cannon on file 6 gets at least 4 more moves this way (it had 12), and nothing is lost.',
    vi: 'Pháo ở cột 6 của bạn có thêm ít nhất 4 nước đi theo cách này (trước đó chỉ có 12), và không mất gì.',
  },
  'a03l2-04.n2.tempt': {
    en: 'R4+8 looks active, but after K5=6 your opponent wins material. Freeing your Cannon on file 6 is the better plan.',
    vi: 'X4.8 trông tích cực, nhưng sau Tg5-6 đối phương ăn được quân. Giải phóng Pháo ở cột 6 của bạn là kế hoạch tốt hơn.',
  },
  'a03l2-04.purpose': {
    en: 'Your Cannon on file 6 is hemmed in where it stands and had only 2 moves. H7+6, H7-9, -C-1, E5+3 give it real scope without losing anything.',
    vi: 'Pháo ở cột 6 của bạn đang bị bó buộc ở chỗ đứng và chỉ có 2 nước đi. M7.6, M7/9, Ps/1, T5.3 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03l2-04.key': {
    en: 'After -C-1, your opponent\'s best reply by the engine is C4=7; it wins nothing.',
    vi: 'Sau Ps/1, nước đáp tốt nhất của đối phương theo máy là P4-7; nó không ăn được gì.',
  },
  'a03l2-04.error': {
    en: 'That move leaves your Cannon on file 6 with few moves, or it loses material. A Cannon needs open lines: give it a free file or rank, or move the piece that hems it in, without losing anything.',
    vi: 'Nước đó để Pháo ở cột 6 của bạn vẫn ít nước đi, hoặc bị mất quân. Pháo cần đường thông thoáng: cho nó một cột hoặc hàng trống, hoặc dời quân đang bó buộc nó, mà không mất gì.',
  },
  'a03l2-05.r.free': {
    en: 'Your Horse on file 5 gets at least 2 more moves this way (it had 2), and nothing is lost.',
    vi: 'Mã ở cột 5 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'a03l2-05.tempt': {
    en: 'R6=7 looks active, but after P3+1 your opponent wins material. Freeing your Horse on file 5 is the better plan.',
    vi: 'X6-7 trông tích cực, nhưng sau B3.1 đối phương ăn được quân. Giải phóng Mã ở cột 5 của bạn là kế hoạch tốt hơn.',
  },
  'a03l2-05.purpose': {
    en: 'Your Horse on file 5 has a piece on its leg and had only 2 moves. H5+6, H5+4 give it real scope without losing anything.',
    vi: 'Mã ở cột 5 của bạn đang bị cản chân và chỉ có 2 nước đi. M5.6, M5.4 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03l2-05.key': {
    en: 'After H5+6, your opponent\'s best reply by the engine is C4+4; it wins nothing.',
    vi: 'Sau M5.6, nước đáp tốt nhất của đối phương theo máy là P4.4; nó không ăn được gì.',
  },
  'a03l2-05.error': {
    en: 'That move leaves your Horse on file 5 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 5 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03l2-06.r.free': {
    en: 'Your Cannon on file 1 gets at least 2 more moves this way (it had 2), and nothing is lost.',
    vi: 'Pháo ở cột 1 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'a03l2-06.tempt': {
    en: 'R6+6 looks active, but after R1=4 your opponent wins material. Freeing your Cannon on file 1 is the better plan.',
    vi: 'X6.6 trông tích cực, nhưng sau X1-4 đối phương ăn được quân. Giải phóng Pháo ở cột 1 của bạn là kế hoạch tốt hơn.',
  },
  'a03l2-06.n1.r.free': {
    en: 'Your Cannon on file 1 gets at least 1 more moves this way (it had 4), and nothing is lost.',
    vi: 'Pháo ở cột 1 của bạn có thêm ít nhất 1 nước đi theo cách này (trước đó chỉ có 4), và không mất gì.',
  },
  'a03l2-06.n1.tempt': {
    en: 'R6+6 looks active, but after R1=4 your opponent wins material. Freeing your Cannon on file 1 is the better plan.',
    vi: 'X6.6 trông tích cực, nhưng sau X1-4 đối phương ăn được quân. Giải phóng Pháo ở cột 1 của bạn là kế hoạch tốt hơn.',
  },
  'a03l2-06.purpose': {
    en: 'Your Cannon on file 1 is hemmed in where it stands and had only 2 moves. H1-3, C1+2 give it real scope without losing anything.',
    vi: 'Pháo ở cột 1 của bạn đang bị bó buộc ở chỗ đứng và chỉ có 2 nước đi. M1/3, P1.2 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03l2-06.key': {
    en: 'After C1+2, your opponent\'s best reply by the engine is C8=9; it wins nothing.',
    vi: 'Sau P1.2, nước đáp tốt nhất của đối phương theo máy là P8-9; nó không ăn được gì.',
  },
  'a03l2-06.error': {
    en: 'That move leaves your Cannon on file 1 with few moves, or it loses material. A Cannon needs open lines: give it a free file or rank, or move the piece that hems it in, without losing anything.',
    vi: 'Nước đó để Pháo ở cột 1 của bạn vẫn ít nước đi, hoặc bị mất quân. Pháo cần đường thông thoáng: cho nó một cột hoặc hàng trống, hoặc dời quân đang bó buộc nó, mà không mất gì.',
  },
  'a03l3-01.text': {
    en: 'Contrast: C8+3 (to the highlighted point) looks active, but your opponent answers it and wins material. Freeing your Horse on file 3, whose few moves are marked, is the better plan here.',
    vi: 'So sánh: P8.3 (vào điểm được tô sáng) trông tích cực, nhưng đối phương đỡ được và ăn được quân. Ở đây, giải phóng Mã ở cột 3 của bạn, có ít nước đi đã được đánh dấu, là kế hoạch tốt hơn.',
  },
  'a03l3-02.r.free': {
    en: 'Your Cannon on file 9 gets at least 3 more moves this way (it had 2), and nothing is lost.',
    vi: 'Pháo ở cột 9 của bạn có thêm ít nhất 3 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'a03l3-02.tempt': {
    en: 'R2=3 looks active, but after E5-7 your opponent wins material. Freeing your Cannon on file 9 is the better plan.',
    vi: 'X2-3 trông tích cực, nhưng sau T5/7 đối phương ăn được quân. Giải phóng Pháo ở cột 9 của bạn là kế hoạch tốt hơn.',
  },
  'a03l3-02.hint': {
    en: 'Count the moves of each Chariot, Horse and Cannon: your Cannon on file 9 has the fewest.',
    vi: 'Hãy đếm nước đi của từng Xe, Mã, Pháo: Pháo ở cột 9 của bạn có ít nhất.',
  },
  'a03l3-02.purpose': {
    en: 'Your Cannon on file 9 is hemmed in where it stands and had only 2 moves. R9=8, C9=8 give it real scope without losing anything.',
    vi: 'Pháo ở cột 9 của bạn đang bị bó buộc ở chỗ đứng và chỉ có 2 nước đi. X9-8, P9-8 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03l3-02.key': {
    en: 'After C9=8, your opponent\'s best reply by the engine is R2=1; it wins nothing.',
    vi: 'Sau P9-8, nước đáp tốt nhất của đối phương theo máy là X2-1; nó không ăn được gì.',
  },
  'a03l3-02.error': {
    en: 'That move leaves your Cannon on file 9 with few moves, or it loses material. A Cannon needs open lines: give it a free file or rank, or move the piece that hems it in, without losing anything.',
    vi: 'Nước đó để Pháo ở cột 9 của bạn vẫn ít nước đi, hoặc bị mất quân. Pháo cần đường thông thoáng: cho nó một cột hoặc hàng trống, hoặc dời quân đang bó buộc nó, mà không mất gì.',
  },
  'a03l3-03.r.free': {
    en: 'Your Cannon on file 4 gets at least 4 more moves this way (it had 1), and nothing is lost.',
    vi: 'Pháo ở cột 4 của bạn có thêm ít nhất 4 nước đi theo cách này (trước đó chỉ có 1), và không mất gì.',
  },
  'a03l3-03.tempt': {
    en: 'R7+1 looks active, but after P3+1 your opponent wins material. Freeing your Cannon on file 4 is the better plan.',
    vi: 'X7.1 trông tích cực, nhưng sau B3.1 đối phương ăn được quân. Giải phóng Pháo ở cột 4 của bạn là kế hoạch tốt hơn.',
  },
  'a03l3-03.hint': {
    en: 'Count the moves of each Chariot, Horse and Cannon: your Cannon on file 4 has the fewest.',
    vi: 'Hãy đếm nước đi của từng Xe, Mã, Pháo: Pháo ở cột 4 của bạn có ít nhất.',
  },
  'a03l3-03.purpose': {
    en: 'Your Cannon on file 4 is hemmed in where it stands and had only 1 moves. E5-3, C4-1 give it real scope without losing anything.',
    vi: 'Pháo ở cột 4 của bạn đang bị bó buộc ở chỗ đứng và chỉ có 1 nước đi. T5/3, P4/1 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03l3-03.key': {
    en: 'After C4-1, your opponent\'s best reply by the engine is C8+2; it wins nothing.',
    vi: 'Sau P4/1, nước đáp tốt nhất của đối phương theo máy là P8.2; nó không ăn được gì.',
  },
  'a03l3-03.error': {
    en: 'That move leaves your Cannon on file 4 with few moves, or it loses material. A Cannon needs open lines: give it a free file or rank, or move the piece that hems it in, without losing anything.',
    vi: 'Nước đó để Pháo ở cột 4 của bạn vẫn ít nước đi, hoặc bị mất quân. Pháo cần đường thông thoáng: cho nó một cột hoặc hàng trống, hoặc dời quân đang bó buộc nó, mà không mất gì.',
  },
  'a03l3-04.r.free': {
    en: 'Your Horse on file 9 gets at least 2 more moves this way (it had 2), and nothing is lost.',
    vi: 'Mã ở cột 9 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'a03l3-04.tempt': {
    en: 'C2+4 looks active, but after H6+8 your opponent wins material. Freeing your Horse on file 9 is the better plan.',
    vi: 'P2.4 trông tích cực, nhưng sau M6.8 đối phương ăn được quân. Giải phóng Mã ở cột 9 của bạn là kế hoạch tốt hơn.',
  },
  'a03l3-04.purpose': {
    en: 'Your Horse on file 9 has a piece on its leg and had only 2 moves. H9+8, H9-7 give it real scope without losing anything.',
    vi: 'Mã ở cột 9 của bạn đang bị cản chân và chỉ có 2 nước đi. M9.8, M9/7 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03l3-04.key': {
    en: 'After H9+8, your opponent\'s best reply by the engine is R9=6; it wins nothing.',
    vi: 'Sau M9.8, nước đáp tốt nhất của đối phương theo máy là X9-6; nó không ăn được gì.',
  },
  'a03l3-04.error': {
    en: 'That move leaves your Horse on file 9 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 9 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03l3-05.r.free': {
    en: 'Your Horse on file 3 gets at least 2 more moves this way (it had 2), and nothing is lost.',
    vi: 'Mã ở cột 3 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'a03l3-05.tempt': {
    en: 'R2+5 looks active, but after R8+2 your opponent wins material. Freeing your Horse on file 3 is the better plan.',
    vi: 'X2.5 trông tích cực, nhưng sau X8.2 đối phương ăn được quân. Giải phóng Mã ở cột 3 của bạn là kế hoạch tốt hơn.',
  },
  'a03l3-05.purpose': {
    en: 'Your Horse on file 3 has a piece on its leg and had only 2 moves. H3-5, P3+1 give it real scope without losing anything.',
    vi: 'Mã ở cột 3 của bạn đang bị cản chân và chỉ có 2 nước đi. M3/5, B3.1 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03l3-05.key': {
    en: 'After H3-5, your opponent\'s best reply by the engine is C4=2; it wins nothing.',
    vi: 'Sau M3/5, nước đáp tốt nhất của đối phương theo máy là P4-2; nó không ăn được gì.',
  },
  'a03l3-05.error': {
    en: 'That move leaves your Horse on file 3 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 3 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03-c01.x': {
    en: 'Your Chariot on file 1 has not left its corner yet: it has only 0 moves, fewer than any of your other Chariots, Horses and Cannons (the next has 2).',
    vi: 'Xe ở cột 1 của bạn vẫn chưa rời góc: nó chỉ có 0 nước đi, ít hơn mọi Xe, Mã, Pháo khác của bạn (quân kế tiếp có 2).',
  },
  'a03-c02.r.free': {
    en: 'Your Horse on file 1 gets at least 2 more moves this way (it had 2), and nothing is lost.',
    vi: 'Mã ở cột 1 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'a03-c02.tempt': {
    en: 'R8=7 looks active, but after P3+1 your opponent wins material. Freeing your Horse on file 1 is the better plan.',
    vi: 'X8-7 trông tích cực, nhưng sau B3.1 đối phương ăn được quân. Giải phóng Mã ở cột 1 của bạn là kế hoạch tốt hơn.',
  },
  'a03-c02.purpose': {
    en: 'Your Horse on file 1 has a piece on its leg and had only 2 moves. H1-3, H1+3 give it real scope without losing anything.',
    vi: 'Mã ở cột 1 của bạn đang bị cản chân và chỉ có 2 nước đi. M1/3, M1.3 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03-c02.key': {
    en: 'After H1-3, your opponent\'s best reply by the engine is A6+5; it wins nothing.',
    vi: 'Sau M1/3, nước đáp tốt nhất của đối phương theo máy là S6.5; nó không ăn được gì.',
  },
  'a03-c02.error': {
    en: 'That move leaves your Horse on file 1 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 1 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03-c03.r.free': {
    en: 'Your Horse on file 1 gets at least 2 more moves this way (it had 2), and nothing is lost.',
    vi: 'Mã ở cột 1 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'a03-c03.tempt': {
    en: 'C2+5 looks active, but after C5=8 your opponent wins material. Freeing your Horse on file 1 is the better plan.',
    vi: 'P2.5 trông tích cực, nhưng sau P5-8 đối phương ăn được quân. Giải phóng Mã ở cột 1 của bạn là kế hoạch tốt hơn.',
  },
  'a03-c03.purpose': {
    en: 'Your Horse on file 1 has a piece on its leg and had only 2 moves. H1+2, H1-3 give it real scope without losing anything.',
    vi: 'Mã ở cột 1 của bạn đang bị cản chân và chỉ có 2 nước đi. M1.2, M1/3 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03-c03.key': {
    en: 'After H1+2, your opponent\'s best reply by the engine is C7+3; it wins nothing.',
    vi: 'Sau M1.2, nước đáp tốt nhất của đối phương theo máy là P7.3; nó không ăn được gì.',
  },
  'a03-c03.error': {
    en: 'That move leaves your Horse on file 1 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 1 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03-c04.r.free': {
    en: 'Your Chariot on file 1 gets at least 7 more moves this way (it had 2), and nothing is lost.',
    vi: 'Xe ở cột 1 của bạn có thêm ít nhất 7 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'a03-c04.tempt': {
    en: 'C8=5 looks active, but after R2+5 your opponent wins material. Freeing your Chariot on file 1 is the better plan.',
    vi: 'P8-5 trông tích cực, nhưng sau X2.5 đối phương ăn được quân. Giải phóng Xe ở cột 1 của bạn là kế hoạch tốt hơn.',
  },
  'a03-c04.purpose': {
    en: 'Your Chariot on file 1 has not left its corner yet and had only 2 moves. R1=2, R1+1 give it real scope without losing anything.',
    vi: 'Xe ở cột 1 của bạn vẫn chưa rời góc và chỉ có 2 nước đi. X1-2, X1.1 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03-c04.key': {
    en: 'After R1=2, your opponent\'s best reply by the engine is R8+9; it wins nothing.',
    vi: 'Sau X1-2, nước đáp tốt nhất của đối phương theo máy là X8.9; nó không ăn được gì.',
  },
  'a03-c04.error': {
    en: 'That move leaves your Chariot on file 1 with few moves, or it loses material. Bring that Chariot out of its corner onto an open file or rank, without losing anything.',
    vi: 'Nước đó để Xe ở cột 1 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy đưa Xe đó ra khỏi góc, lên một cột hoặc hàng thông thoáng, mà không mất gì.',
  },
  'a03-c05.r.free': {
    en: 'Your Horse on file 7 gets at least 2 more moves this way (it had 1), and nothing is lost.',
    vi: 'Mã ở cột 7 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 1), và không mất gì.',
  },
  'a03-c05.tempt': {
    en: 'C2=3 looks active, but after H6-7 your opponent wins material. Freeing your Horse on file 7 is the better plan.',
    vi: 'P2-3 trông tích cực, nhưng sau M6/7 đối phương ăn được quân. Giải phóng Mã ở cột 7 của bạn là kế hoạch tốt hơn.',
  },
  'a03-c05.purpose': {
    en: 'Your Horse on file 7 has a piece on its leg and had only 1 moves. P7+1, R7=8, R7=6 give it real scope without losing anything.',
    vi: 'Mã ở cột 7 của bạn đang bị cản chân và chỉ có 1 nước đi. B7.1, X7-8, X7-6 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03-c05.key': {
    en: 'After P7+1, your opponent\'s best reply by the engine is A6+5; it wins nothing.',
    vi: 'Sau B7.1, nước đáp tốt nhất của đối phương theo máy là S6.5; nó không ăn được gì.',
  },
  'a03-c05.error': {
    en: 'That move leaves your Horse on file 7 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 7 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03-c06.x': {
    en: 'Your Horse on file 4 has a piece on its leg: it has only 0 moves, fewer than any of your other Chariots, Horses and Cannons (the next has 2).',
    vi: 'Mã ở cột 4 của bạn đang bị cản chân: nó chỉ có 0 nước đi, ít hơn mọi Xe, Mã, Pháo khác của bạn (quân kế tiếp có 2).',
  },
  'a03-c07.r.free': {
    en: 'Your Horse on file 4 gets at least 2 more moves this way (it had 0), and nothing is lost.',
    vi: 'Mã ở cột 4 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 0), và không mất gì.',
  },
  'a03-c07.tempt': {
    en: 'R6+4 looks active, but after C2=4 your opponent wins material. Freeing your Horse on file 4 is the better plan.',
    vi: 'X6.4 trông tích cực, nhưng sau P2-4 đối phương ăn được quân. Giải phóng Mã ở cột 4 của bạn là kế hoạch tốt hơn.',
  },
  'a03-c07.purpose': {
    en: 'Your Horse on file 4 has a piece on its leg and had only 0 moves. C3=2, C3=1, C3-1, C3+1 give it real scope without losing anything.',
    vi: 'Mã ở cột 4 của bạn đang bị cản chân và chỉ có 0 nước đi. P3-2, P3-1, P3/1, P3.1 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03-c07.key': {
    en: 'After C3=2, your opponent\'s best reply by the engine is A6+5; it wins nothing.',
    vi: 'Sau P3-2, nước đáp tốt nhất của đối phương theo máy là S6.5; nó không ăn được gì.',
  },
  'a03-c07.error': {
    en: 'That move leaves your Horse on file 4 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 4 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03-c08.r.free': {
    en: 'Your Horse on file 5 gets at least 2 more moves this way (it had 0), and nothing is lost.',
    vi: 'Mã ở cột 5 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 0), và không mất gì.',
  },
  'a03-c08.tempt': {
    en: 'C5+4 looks active, but after H3+5 your opponent wins material. Freeing your Horse on file 5 is the better plan.',
    vi: 'P5.4 trông tích cực, nhưng sau M3.5 đối phương ăn được quân. Giải phóng Mã ở cột 5 của bạn là kế hoạch tốt hơn.',
  },
  'a03-c08.purpose': {
    en: 'Your Horse on file 5 has a piece on its leg and had only 0 moves. C5=6, C5=4 give it real scope without losing anything.',
    vi: 'Mã ở cột 5 của bạn đang bị cản chân và chỉ có 0 nước đi. P5-6, P5-4 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03-c08.key': {
    en: 'After C5=6, your opponent\'s best reply by the engine is +C=1; it wins nothing.',
    vi: 'Sau P5-6, nước đáp tốt nhất của đối phương theo máy là Pt-1; nó không ăn được gì.',
  },
  'a03-c08.error': {
    en: 'That move leaves your Horse on file 5 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 5 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03-c09.x': {
    en: 'Your Horse on file 8 is still at home with a piece on its leg: it has only 0 moves, fewer than any of your other Chariots, Horses and Cannons (the next has 2).',
    vi: 'Mã ở cột 8 của bạn vẫn ở chỗ cũ và bị cản chân: nó chỉ có 0 nước đi, ít hơn mọi Xe, Mã, Pháo khác của bạn (quân kế tiếp có 2).',
  },
  'a03-c10.r.free': {
    en: 'Your Cannon on file 9 gets at least 2 more moves this way (it had 2), and nothing is lost.',
    vi: 'Pháo ở cột 9 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'a03-c10.tempt': {
    en: 'R4+2 looks active, but after -C=6 your opponent wins material. Freeing your Cannon on file 9 is the better plan.',
    vi: 'X4.2 trông tích cực, nhưng sau Ps-6 đối phương ăn được quân. Giải phóng Pháo ở cột 9 của bạn là kế hoạch tốt hơn.',
  },
  'a03-c10.purpose': {
    en: 'Your Cannon on file 9 is hemmed in where it stands and had only 2 moves. H7-6, C9=8, R9=7 give it real scope without losing anything.',
    vi: 'Pháo ở cột 9 của bạn đang bị bó buộc ở chỗ đứng và chỉ có 2 nước đi. M7/6, P9-8, X9-7 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03-c10.key': {
    en: 'After C9=8, your opponent\'s best reply by the engine is E7+5; it wins nothing.',
    vi: 'Sau P9-8, nước đáp tốt nhất của đối phương theo máy là T7.5; nó không ăn được gì.',
  },
  'a03-c10.error': {
    en: 'That move leaves your Cannon on file 9 with few moves, or it loses material. A Cannon needs open lines: give it a free file or rank, or move the piece that hems it in, without losing anything.',
    vi: 'Nước đó để Pháo ở cột 9 của bạn vẫn ít nước đi, hoặc bị mất quân. Pháo cần đường thông thoáng: cho nó một cột hoặc hàng trống, hoặc dời quân đang bó buộc nó, mà không mất gì.',
  },
  'a03-c11.r.free': {
    en: 'Your Horse on file 6 gets at least 2 more moves this way (it had 1), and nothing is lost.',
    vi: 'Mã ở cột 6 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 1), và không mất gì.',
  },
  'a03-c11.tempt': {
    en: 'R1+4 looks active, but after R4+7 your opponent wins material. Freeing your Horse on file 6 is the better plan.',
    vi: 'X1.4 trông tích cực, nhưng sau X4.7 đối phương ăn được quân. Giải phóng Mã ở cột 6 của bạn là kế hoạch tốt hơn.',
  },
  'a03-c11.purpose': {
    en: 'Your Horse on file 6 has a piece on its leg and had only 1 moves. C7=8, C7=9, C7-1, C7+1 give it real scope without losing anything.',
    vi: 'Mã ở cột 6 của bạn đang bị cản chân và chỉ có 1 nước đi. P7-8, P7-9, P7/1, P7.1 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03-c11.key': {
    en: 'After C7=8, your opponent\'s best reply by the engine is H9+8; it wins nothing.',
    vi: 'Sau P7-8, nước đáp tốt nhất của đối phương theo máy là M9.8; nó không ăn được gì.',
  },
  'a03-c11.error': {
    en: 'That move leaves your Horse on file 6 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 6 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03-c12.r.free': {
    en: 'Your Cannon on file 1 gets at least 3 more moves this way (it had 1), and nothing is lost.',
    vi: 'Pháo ở cột 1 của bạn có thêm ít nhất 3 nước đi theo cách này (trước đó chỉ có 1), và không mất gì.',
  },
  'a03-c12.tempt': {
    en: 'C6+5 looks active, but your Cannon on file 1 still has only 1 moves after it. Free that piece first.',
    vi: 'P6.5 trông tích cực, nhưng sau đó Pháo ở cột 1 của bạn vẫn chỉ có 1 nước đi. Hãy giải phóng quân đó trước.',
  },
  'a03-c12.purpose': {
    en: 'Your Cannon on file 1 is hemmed in where it stands and had only 1 moves. H1+2, H1+3 give it real scope without losing anything.',
    vi: 'Pháo ở cột 1 của bạn đang bị bó buộc ở chỗ đứng và chỉ có 1 nước đi. M1.2, M1.3 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03-c12.key': {
    en: 'After H1+2, your opponent\'s best reply by the engine is C9+6; it wins nothing.',
    vi: 'Sau M1.2, nước đáp tốt nhất của đối phương theo máy là P9.6; nó không ăn được gì.',
  },
  'a03-c12.error': {
    en: 'That move leaves your Cannon on file 1 with few moves, or it loses material. A Cannon needs open lines: give it a free file or rank, or move the piece that hems it in, without losing anything.',
    vi: 'Nước đó để Pháo ở cột 1 của bạn vẫn ít nước đi, hoặc bị mất quân. Pháo cần đường thông thoáng: cho nó một cột hoặc hàng trống, hoặc dời quân đang bó buộc nó, mà không mất gì.',
  },
  'a03-c13.r.free': {
    en: 'Your Horse on file 3 gets at least 2 more moves this way (it had 2), and nothing is lost.',
    vi: 'Mã ở cột 3 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'a03-c13.tempt': {
    en: 'R8=7 looks active, but after R3-1 your opponent wins material. Freeing your Horse on file 3 is the better plan.',
    vi: 'X8-7 trông tích cực, nhưng sau X3/1 đối phương ăn được quân. Giải phóng Mã ở cột 3 của bạn là kế hoạch tốt hơn.',
  },
  'a03-c13.purpose': {
    en: 'Your Horse on file 3 has a piece on its leg and had only 2 moves. P3+1, H3-5 give it real scope without losing anything.',
    vi: 'Mã ở cột 3 của bạn đang bị cản chân và chỉ có 2 nước đi. B3.1, M3/5 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03-c13.key': {
    en: 'After H3-5, your opponent\'s best reply by the engine is K5=4; it wins nothing.',
    vi: 'Sau M3/5, nước đáp tốt nhất của đối phương theo máy là Tg5-4; nó không ăn được gì.',
  },
  'a03-c13.error': {
    en: 'That move leaves your Horse on file 3 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 3 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03-c14.x': {
    en: 'Your Cannon on file 5 is hemmed in where it stands: it has only 0 moves, fewer than any of your other Chariots, Horses and Cannons (the next has 4).',
    vi: 'Pháo ở cột 5 của bạn đang bị bó buộc ở chỗ đứng: nó chỉ có 0 nước đi, ít hơn mọi Xe, Mã, Pháo khác của bạn (quân kế tiếp có 4).',
  },
  'a03-c15.r.free': {
    en: 'Your Horse on file 3 gets at least 2 more moves this way (it had 2), and nothing is lost.',
    vi: 'Mã ở cột 3 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'a03-c15.tempt': {
    en: 'R8+5 looks active, but after R2+1 your opponent wins material. Freeing your Horse on file 3 is the better plan.',
    vi: 'X8.5 trông tích cực, nhưng sau X2.1 đối phương ăn được quân. Giải phóng Mã ở cột 3 của bạn là kế hoạch tốt hơn.',
  },
  'a03-c15.purpose': {
    en: 'Your Horse on file 3 has a piece on its leg and had only 2 moves. H3-5, P3+1 give it real scope without losing anything.',
    vi: 'Mã ở cột 3 của bạn đang bị cản chân và chỉ có 2 nước đi. M3/5, B3.1 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03-c15.key': {
    en: 'After H3-5, your opponent\'s best reply by the engine is P1+1; it wins nothing.',
    vi: 'Sau M3/5, nước đáp tốt nhất của đối phương theo máy là B1.1; nó không ăn được gì.',
  },
  'a03-c15.error': {
    en: 'That move leaves your Horse on file 3 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 3 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03-c16.r.free': {
    en: 'Your Cannon on file 1 gets at least 2 more moves this way (it had 2), and nothing is lost.',
    vi: 'Pháo ở cột 1 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'a03-c16.tempt': {
    en: 'C6=9 looks active, but after H3+1 your opponent wins material. Freeing your Cannon on file 1 is the better plan.',
    vi: 'P6-9 trông tích cực, nhưng sau M3.1 đối phương ăn được quân. Giải phóng Pháo ở cột 1 của bạn là kế hoạch tốt hơn.',
  },
  'a03-c16.purpose': {
    en: 'Your Cannon on file 1 is hemmed in where it stands and had only 2 moves. C1+4, H3-4, H3+5 give it real scope without losing anything.',
    vi: 'Pháo ở cột 1 của bạn đang bị bó buộc ở chỗ đứng và chỉ có 2 nước đi. P1.4, M3/4, M3.5 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'a03-c16.key': {
    en: 'After C1+4, your opponent\'s best reply by the engine is C5+3; it wins nothing.',
    vi: 'Sau P1.4, nước đáp tốt nhất của đối phương theo máy là P5.3; nó không ăn được gì.',
  },
  'a03-c16.error': {
    en: 'That move leaves your Cannon on file 1 with few moves, or it loses material. A Cannon needs open lines: give it a free file or rank, or move the piece that hems it in, without losing anything.',
    vi: 'Nước đó để Pháo ở cột 1 của bạn vẫn ít nước đi, hoặc bị mất quân. Pháo cần đường thông thoáng: cho nó một cột hoặc hàng trống, hoặc dời quân đang bó buộc nó, mà không mất gì.',
  },
  'pa-01.x': {
    en: 'Your Horse on file 6 has a piece on its leg: it has only 0 moves, fewer than any of your other Chariots, Horses and Cannons (the next has 2).',
    vi: 'Mã ở cột 6 của bạn đang bị cản chân: nó chỉ có 0 nước đi, ít hơn mọi Xe, Mã, Pháo khác của bạn (quân kế tiếp có 2).',
  },
  'pa-02.r.free': {
    en: 'Your Horse on file 7 gets at least 2 more moves this way (it had 1), and nothing is lost.',
    vi: 'Mã ở cột 7 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 1), và không mất gì.',
  },
  'pa-02.tempt': {
    en: 'C2=5 looks active, but after R8+3 your opponent wins material. Freeing your Horse on file 7 is the better plan.',
    vi: 'P2-5 trông tích cực, nhưng sau X8.3 đối phương ăn được quân. Giải phóng Mã ở cột 7 của bạn là kế hoạch tốt hơn.',
  },
  'pa-02.purpose': {
    en: 'Your Horse on file 7 has a piece on its leg and had only 1 moves. P7+1, R7=6 give it real scope without losing anything.',
    vi: 'Mã ở cột 7 của bạn đang bị cản chân và chỉ có 1 nước đi. B7.1, X7-6 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'pa-02.key': {
    en: 'After P7+1, your opponent\'s best reply by the engine is C7+3; it wins nothing.',
    vi: 'Sau B7.1, nước đáp tốt nhất của đối phương theo máy là P7.3; nó không ăn được gì.',
  },
  'pa-02.error': {
    en: 'That move leaves your Horse on file 7 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 7 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'pa-03.r.free': {
    en: 'Your Horse on file 1 gets at least 2 more moves this way (it had 2), and nothing is lost.',
    vi: 'Mã ở cột 1 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'pa-03.tempt': {
    en: 'C2=5 looks active, but after H3+5 your opponent wins material. Freeing your Horse on file 1 is the better plan.',
    vi: 'P2-5 trông tích cực, nhưng sau M3.5 đối phương ăn được quân. Giải phóng Mã ở cột 1 của bạn là kế hoạch tốt hơn.',
  },
  'pa-03.purpose': {
    en: 'Your Horse on file 1 has a piece on its leg and had only 2 moves. H1+3, H1-3 give it real scope without losing anything.',
    vi: 'Mã ở cột 1 của bạn đang bị cản chân và chỉ có 2 nước đi. M1.3, M1/3 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'pa-03.key': {
    en: 'After H1+3, your opponent\'s best reply by the engine is C2=4; it wins nothing.',
    vi: 'Sau M1.3, nước đáp tốt nhất của đối phương theo máy là P2-4; nó không ăn được gì.',
  },
  'pa-03.error': {
    en: 'That move leaves your Horse on file 1 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 1 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'pa-04.r.free': {
    en: 'Your Horse on file 6 gets at least 3 more moves this way (it had 2), and nothing is lost.',
    vi: 'Mã ở cột 6 của bạn có thêm ít nhất 3 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'pa-04.tempt': {
    en: 'H3+4 looks active, but after R6+5 your opponent wins material. Freeing your Horse on file 6 is the better plan.',
    vi: 'M3.4 trông tích cực, nhưng sau X6.5 đối phương ăn được quân. Giải phóng Mã ở cột 6 của bạn là kế hoạch tốt hơn.',
  },
  'pa-04.purpose': {
    en: 'Your Horse on file 6 has a piece on its leg and had only 2 moves. H6+7, H6+8 give it real scope without losing anything.',
    vi: 'Mã ở cột 6 của bạn đang bị cản chân và chỉ có 2 nước đi. M6.7, M6.8 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'pa-04.key': {
    en: 'After H6+7, your opponent\'s best reply by the engine is P7+1; it wins nothing.',
    vi: 'Sau M6.7, nước đáp tốt nhất của đối phương theo máy là B7.1; nó không ăn được gì.',
  },
  'pa-04.error': {
    en: 'That move leaves your Horse on file 6 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 6 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'pa-05.r.free': {
    en: 'Your Horse on file 7 gets at least 2 more moves this way (it had 1), and nothing is lost.',
    vi: 'Mã ở cột 7 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 1), và không mất gì.',
  },
  'pa-05.tempt': {
    en: 'C6+2 looks active, but after R5=4 your opponent wins material. Freeing your Horse on file 7 is the better plan.',
    vi: 'P6.2 trông tích cực, nhưng sau X5-4 đối phương ăn được quân. Giải phóng Mã ở cột 7 của bạn là kế hoạch tốt hơn.',
  },
  'pa-05.purpose': {
    en: 'Your Horse on file 7 has a piece on its leg and had only 1 moves. R7=8, R7=6 give it real scope without losing anything.',
    vi: 'Mã ở cột 7 của bạn đang bị cản chân và chỉ có 1 nước đi. X7-8, X7-6 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'pa-05.key': {
    en: 'After R7=8, your opponent\'s best reply by the engine is P3+1; it wins nothing.',
    vi: 'Sau X7-8, nước đáp tốt nhất của đối phương theo máy là B3.1; nó không ăn được gì.',
  },
  'pa-05.error': {
    en: 'That move leaves your Horse on file 7 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 7 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'pa-06.x': {
    en: 'Your Horse on file 9 has a piece on its leg: it has only 2 moves, fewer than any of your other Chariots, Horses and Cannons (the next has 4).',
    vi: 'Mã ở cột 9 của bạn đang bị cản chân: nó chỉ có 2 nước đi, ít hơn mọi Xe, Mã, Pháo khác của bạn (quân kế tiếp có 4).',
  },
  'pa-07.r.free': {
    en: 'Your Horse on file 3 gets at least 2 more moves this way (it had 1), and nothing is lost.',
    vi: 'Mã ở cột 3 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 1), và không mất gì.',
  },
  'pa-07.tempt': {
    en: 'C8=9 looks active, but after E3+1 your opponent wins material. Freeing your Horse on file 3 is the better plan.',
    vi: 'P8-9 trông tích cực, nhưng sau T3.1 đối phương ăn được quân. Giải phóng Mã ở cột 3 của bạn là kế hoạch tốt hơn.',
  },
  'pa-07.purpose': {
    en: 'Your Horse on file 3 has a piece on its leg and had only 1 moves. P3+1, H3-5 give it real scope without losing anything.',
    vi: 'Mã ở cột 3 của bạn đang bị cản chân và chỉ có 1 nước đi. B3.1, M3/5 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'pa-07.key': {
    en: 'After H3-5, your opponent\'s best reply by the engine is R8+1; it wins nothing.',
    vi: 'Sau M3/5, nước đáp tốt nhất của đối phương theo máy là X8.1; nó không ăn được gì.',
  },
  'pa-07.error': {
    en: 'That move leaves your Horse on file 3 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 3 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'pa-08.r.free': {
    en: 'Your Horse on file 7 gets at least 2 more moves this way (it had 2), and nothing is lost.',
    vi: 'Mã ở cột 7 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'pa-08.tempt': {
    en: 'R2+4 looks active, but after C5=8 your opponent wins material. Freeing your Horse on file 7 is the better plan.',
    vi: 'X2.4 trông tích cực, nhưng sau P5-8 đối phương ăn được quân. Giải phóng Mã ở cột 7 của bạn là kế hoạch tốt hơn.',
  },
  'pa-08.purpose': {
    en: 'Your Horse on file 7 has a piece on its leg and had only 2 moves. C7=6, C7+1 give it real scope without losing anything.',
    vi: 'Mã ở cột 7 của bạn đang bị cản chân và chỉ có 2 nước đi. P7-6, P7.1 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'pa-08.key': {
    en: 'After C7=6, your opponent\'s best reply by the engine is E7+9; it wins nothing.',
    vi: 'Sau P7-6, nước đáp tốt nhất của đối phương theo máy là T7.9; nó không ăn được gì.',
  },
  'pa-08.error': {
    en: 'That move leaves your Horse on file 7 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 7 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'pa-09.x': {
    en: 'Your Horse on file 3 has a piece on its leg: it has only 1 moves, fewer than any of your other Chariots, Horses and Cannons (the next has 3).',
    vi: 'Mã ở cột 3 của bạn đang bị cản chân: nó chỉ có 1 nước đi, ít hơn mọi Xe, Mã, Pháo khác của bạn (quân kế tiếp có 3).',
  },
  'pa-10.r.free': {
    en: 'Your Horse on file 4 gets at least 2 more moves this way (it had 2), and nothing is lost.',
    vi: 'Mã ở cột 4 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'pa-10.tempt': {
    en: 'C4=7 looks active, but after R3+3 your opponent wins material. Freeing your Horse on file 4 is the better plan.',
    vi: 'P4-7 trông tích cực, nhưng sau X3.3 đối phương ăn được quân. Giải phóng Mã ở cột 4 của bạn là kế hoạch tốt hơn.',
  },
  'pa-10.purpose': {
    en: 'Your Horse on file 4 has a piece on its leg and had only 2 moves. H4+2, A5+4 give it real scope without losing anything.',
    vi: 'Mã ở cột 4 của bạn đang bị cản chân và chỉ có 2 nước đi. M4.2, S5.4 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'pa-10.key': {
    en: 'After H4+2, your opponent\'s best reply by the engine is E7+5; it wins nothing.',
    vi: 'Sau M4.2, nước đáp tốt nhất của đối phương theo máy là T7.5; nó không ăn được gì.',
  },
  'pa-10.error': {
    en: 'That move leaves your Horse on file 4 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 4 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'i01-c01.r.free': {
    en: 'Your Horse on file 8 gets at least 2 more moves this way (it had 1), and nothing is lost.',
    vi: 'Mã ở cột 8 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 1), và không mất gì.',
  },
  'i01-c01.tempt': {
    en: 'R8=7 looks active, but after E1-3 your opponent wins material. Freeing your Horse on file 8 is the better plan.',
    vi: 'X8-7 trông tích cực, nhưng sau T1/3 đối phương ăn được quân. Giải phóng Mã ở cột 8 của bạn là kế hoạch tốt hơn.',
  },
  'i01-c01.purpose': {
    en: 'Your Horse on file 8 is still at home with a piece on its leg and had only 1 moves. C8=9, C8=7 give it real scope without losing anything.',
    vi: 'Mã ở cột 8 của bạn vẫn ở chỗ cũ và bị cản chân và chỉ có 1 nước đi. P8-9, P8-7 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'i01-c01.key': {
    en: 'After C8=9, your opponent\'s best reply by the engine is C8=9; it wins nothing.',
    vi: 'Sau P8-9, nước đáp tốt nhất của đối phương theo máy là P8-9; nó không ăn được gì.',
  },
  'i01-c01.error': {
    en: 'That move leaves your Horse on file 8 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 8 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'i01-c02.r.free': {
    en: 'Your Chariot on file 1 gets at least 2 more moves this way (it had 2), and nothing is lost.',
    vi: 'Xe ở cột 1 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'i01-c02.tempt': {
    en: 'C3+4 looks active, but after C2=7 your opponent wins material. Freeing your Chariot on file 1 is the better plan.',
    vi: 'P3.4 trông tích cực, nhưng sau P2-7 đối phương ăn được quân. Giải phóng Xe ở cột 1 của bạn là kế hoạch tốt hơn.',
  },
  'i01-c02.purpose': {
    en: 'Your Chariot on file 1 has not left its corner yet and had only 2 moves. R1=2, R1+1, H1-3 give it real scope without losing anything.',
    vi: 'Xe ở cột 1 của bạn vẫn chưa rời góc và chỉ có 2 nước đi. X1-2, X1.1, M1/3 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'i01-c02.key': {
    en: 'After R1=2, your opponent\'s best reply by the engine is R8+9; it wins nothing.',
    vi: 'Sau X1-2, nước đáp tốt nhất của đối phương theo máy là X8.9; nó không ăn được gì.',
  },
  'i01-c02.error': {
    en: 'That move leaves your Chariot on file 1 with few moves, or it loses material. Bring that Chariot out of its corner onto an open file or rank, without losing anything.',
    vi: 'Nước đó để Xe ở cột 1 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy đưa Xe đó ra khỏi góc, lên một cột hoặc hàng thông thoáng, mà không mất gì.',
  },
  'b08-c01.r.free': {
    en: 'Your Horse on file 9 gets at least 2 more moves this way (it had 0), and nothing is lost.',
    vi: 'Mã ở cột 9 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 0), và không mất gì.',
  },
  'b08-c01.tempt': {
    en: 'C2+2 looks active, but after C2+7 your opponent wins material. Freeing your Horse on file 9 is the better plan.',
    vi: 'P2.2 trông tích cực, nhưng sau P2.7 đối phương ăn được quân. Giải phóng Mã ở cột 9 của bạn là kế hoạch tốt hơn.',
  },
  'b08-c01.purpose': {
    en: 'Your Horse on file 9 has a piece on its leg and had only 0 moves. -R=7, -R-1 give it real scope without losing anything.',
    vi: 'Mã ở cột 9 của bạn đang bị cản chân và chỉ có 0 nước đi. Xs-7, Xs/1 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'b08-c01.key': {
    en: 'After -R=7, your opponent\'s best reply by the engine is R9+1; it wins nothing.',
    vi: 'Sau Xs-7, nước đáp tốt nhất của đối phương theo máy là X9.1; nó không ăn được gì.',
  },
  'b08-c01.error': {
    en: 'That move leaves your Horse on file 9 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 9 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'b08-c02.r.free': {
    en: 'Your Horse on file 7 gets at least 2 more moves this way (it had 2), and nothing is lost.',
    vi: 'Mã ở cột 7 của bạn có thêm ít nhất 2 nước đi theo cách này (trước đó chỉ có 2), và không mất gì.',
  },
  'b08-c02.tempt': {
    en: 'C4=1 looks active, but after H7+9 your opponent wins material. Freeing your Horse on file 7 is the better plan.',
    vi: 'P4-1 trông tích cực, nhưng sau M7.9 đối phương ăn được quân. Giải phóng Mã ở cột 7 của bạn là kế hoạch tốt hơn.',
  },
  'b08-c02.purpose': {
    en: 'Your Horse on file 7 has a piece on its leg and had only 2 moves. H7-5, P7+1 give it real scope without losing anything.',
    vi: 'Mã ở cột 7 của bạn đang bị cản chân và chỉ có 2 nước đi. M7/5, B7.1 giúp nó thật sự hoạt động mà không mất gì.',
  },
  'b08-c02.key': {
    en: 'After H7-5, your opponent\'s best reply by the engine is C2=5; it wins nothing.',
    vi: 'Sau M7/5, nước đáp tốt nhất của đối phương theo máy là P2-5; nó không ăn được gì.',
  },
  'b08-c02.error': {
    en: 'That move leaves your Horse on file 7 with few moves, or it loses material. Look at that Horse\'s legs: free a blocked leg, or move it to a point where it has more moves, without losing anything.',
    vi: 'Nước đó để Mã ở cột 7 của bạn vẫn ít nước đi, hoặc bị mất quân. Hãy xem chân của con Mã đó: gỡ chân bị cản, hoặc đưa nó đến điểm có nhiều nước đi hơn, mà không mất gì.',
  },
  'a03.r.decoyadvance': {
    en: 'This advance looks active, but your opponent answers it and wins material.',
    vi: 'Nước tiến quân này trông tích cực, nhưng đối phương đỡ được và ăn được quân.',
  },
  'a03-g1.t1': {
    en: 'R9=8 looks active, but after R2+7 your opponent wins material. Improving your Cannon on file 1 is the better plan.',
    vi: 'X9-8 trông tích cực, nhưng sau X2.7 đối phương ăn được quân. Cải thiện Pháo ở cột 1 của bạn là kế hoạch tốt hơn.',
  },
  'a03-g1.t2': {
    en: 'R9=8 looks active, but after R2+7 your opponent wins material. Improving your Horse on file 3 is the better plan.',
    vi: 'X9-8 trông tích cực, nhưng sau X2.7 đối phương ăn được quân. Cải thiện Mã ở cột 3 của bạn là kế hoạch tốt hơn.',
  },
  'a03-g1.t3': {
    en: 'R9=8 looks active, but after R2+7 your opponent wins material. Improving your Horse on file 3 is the better plan.',
    vi: 'X9-8 trông tích cực, nhưng sau X2.7 đối phương ăn được quân. Cải thiện Mã ở cột 3 của bạn là kế hoạch tốt hơn.',
  },
  'a03-g1.t4': {
    en: 'C6+4 looks active, but after C8=1 your opponent wins material. Improving your Horse on file 3 is the better plan.',
    vi: 'P6.4 trông tích cực, nhưng sau P8-1 đối phương ăn được quân. Cải thiện Mã ở cột 3 của bạn là kế hoạch tốt hơn.',
  },
  'a03-g1.r.route2': {
    en: 'Continues the route: your Cannon now has at least 11 moves, and nothing is lost.',
    vi: 'Tiếp tục đường đi: Pháo của bạn giờ có ít nhất 11 nước đi, và không mất gì.',
  },
  'a03-g1.r.next': {
    en: 'Your Cannon keeps at least 11 moves, and this gives your Horse more room (at least 4 moves) without losing anything.',
    vi: 'Pháo của bạn vẫn giữ ít nhất 11 nước đi, và nước này giúp Mã có thêm chỗ (ít nhất 4 nước đi) mà không mất gì.',
  },
  'a03-g1.r.small2': {
    en: 'This moves your next poorly placed Horse, but it still has few moves afterwards: free its point first.',
    vi: 'Nước này có di chuyển con Mã đứng kém tiếp theo, nhưng sau đó nó vẫn có ít nước đi: hãy giải phóng điểm của nó trước.',
  },

  // ---------- New course: a07 "Positional defence and counterplay", pilot lesson a07l4 + task a07-g1 (S2.17) ----------
  'a07.title': {
    en: 'Positional defence and counterplay',
    vi: 'Phòng thủ thế trận và phản công',
  },
  'a07.desc': {
    en: 'Stop your opponent\'s plan before it becomes a tactic, then create threats of your own.',
    vi: 'Chặn kế hoạch của đối phương trước khi nó thành đòn chiến thuật, rồi tạo đòn đe dọa của riêng bạn.',
  },
  'a07l4.title': {
    en: 'Under pressure as Black',
    vi: 'Cầm quân Đen dưới sức ép',
  },
  'a07.p.hold': {
    en: 'Black to move. Red is pressing. Find a move that stops Red\'s plan without losing anything.',
    vi: 'Đen đi. Đỏ đang gây sức ép. Hãy tìm nước chặn được kế hoạch của Đỏ mà không mất gì.',
  },
  'a07.n.black': {
    en: 'Black to move. Play the best move.',
    vi: 'Đen đi. Hãy đi nước tốt nhất.',
  },
  'a07.r.nocounter': {
    en: 'Safe, but it creates no threat of your own: Red keeps the initiative. Look for the safe move that also threatens something.',
    vi: 'An toàn, nhưng không tạo đòn đe dọa nào: Đỏ vẫn giữ thế chủ động. Hãy tìm nước an toàn đồng thời đe dọa được quân đối phương.',
  },
  'a07.r.passive': {
    en: 'A passive retreat: it does not stop Red\'s plan, and Red wins material within the next two moves.',
    vi: 'Một nước lui bị động: nó không chặn được kế hoạch của Đỏ, và Đỏ ăn được quân trong hai nước tới.',
  },
  'a07.r.later': {
    en: 'Nothing big is lost at once, but this does not stop Red\'s plan: Red wins material within the next two moves.',
    vi: 'Không mất gì lớn ngay, nhưng nước này không chặn được kế hoạch của Đỏ: Đỏ ăn được quân trong hai nước tới.',
  },
  'a07.r.check': {
    en: 'This check gains nothing, and Red\'s answer wins material or leads to mate.',
    vi: 'Nước chiếu này không được gì, và nước đáp của Đỏ ăn được quân hoặc dẫn đến chiếu bí.',
  },
  'a07.r.capture': {
    en: 'This capture loses more than it takes, or lets Red mate.',
    vi: 'Nước ăn quân này mất nhiều hơn được, hoặc để Đỏ chiếu bí.',
  },
  'a07-g1.p': {
    en: 'Black to move. Red is attacking. Hold the position without losing anything, and create a threat of your own when you can.',
    vi: 'Đen đi. Đỏ đang tấn công. Hãy giữ thế mà không mất gì, và tạo đòn đe dọa của riêng bạn khi có thể.',
  },
  'a07-g1.done': {
    en: 'You held Red\'s attack and created a threat of your own.',
    vi: 'Bạn đã giữ vững trước đòn tấn công của Đỏ và tạo được đòn đe dọa của riêng mình.',
  },
  'a07l4-01.text': {
    en: 'Under Central Cannon pressure, first ask what Red wants. Here Red threatens C2=7 (that move is highlighted). A good defence stops the threat without losing anything, and is not merely passive: when you can, choose the safe move that also creates a threat of your own.',
    vi: 'Khi bị Pháo đầu gây sức ép, trước hết hãy hỏi Đỏ muốn gì. Ở đây Đỏ đe dọa P2-7 (nước đi đó được tô sáng). Phòng thủ tốt là chặn được đòn đe dọa mà không mất gì, và không chỉ bị động: khi có thể, hãy chọn nước an toàn đồng thời tạo đòn đe dọa của riêng bạn.',
  },
  'a07l4-02.r.b8-c8': {
    en: 'C2=3 meets Red\'s threat (R8+3) and keeps your pieces safe for the next moves.',
    vi: 'P2-3 chặn được đòn đe dọa của Đỏ (X8.3) và giữ an toàn cho các quân trong những nước tới.',
  },
  'a07l4-02.r.b8-d8': {
    en: 'C2=4 meets Red\'s threat (R8+3) and keeps your pieces safe for the next moves.',
    vi: 'P2-4 chặn được đòn đe dọa của Đỏ (X8.3) và giữ an toàn cho các quân trong những nước tới.',
  },
  'a07l4-02.tempt': {
    en: 'C8-2 looks solid, but Red answers C5=3 and wins material within two moves.',
    vi: 'P8/2 trông chắc chắn, nhưng Đỏ đáp P5-3 và ăn được quân trong vòng hai nước.',
  },
  'a07l4-02.hint': {
    en: 'What does Red threaten if you do nothing? Look at R8+3.',
    vi: 'Nếu bạn không làm gì, Đỏ đe dọa điều gì? Hãy xem nước X8.3.',
  },
  'a07l4-02.purpose': {
    en: 'Red was threatening R8+3. C2=3, C2=4 each stop it and lose nothing in the next moves.',
    vi: 'Đỏ đang đe dọa X8.3. P2-3, P2-4 đều chặn được và không mất gì trong những nước tới.',
  },
  'a07l4-02.key': {
    en: 'After C2=3, Red\'s best reply is E7+9, and your pieces stay safe.',
    vi: 'Sau P2-3, nước đáp tốt nhất của Đỏ là T7.9, và các quân của bạn vẫn an toàn.',
  },
  'a07l4-02.error': {
    en: 'That move does not stop Red\'s plan: R8+3 or its follow-up wins material within two moves. Find a safe move that meets this threat: protect the target, move it out of the attack, or block Red\'s line, then check Red\'s reply.',
    vi: 'Nước đó không chặn được kế hoạch của Đỏ: X8.3 hoặc nước tiếp theo ăn được quân trong hai nước. Hãy tìm nước an toàn chặn đòn này: bảo vệ quân bị nhắm, đưa nó ra khỏi đòn đánh, hoặc chặn đường của Đỏ, rồi kiểm tra nước đáp của Đỏ.',
  },
  'a07l4-03.r.i7-g8': {
    en: 'H9-7 meets Red\'s threat (R2+5) and keeps your pieces safe for the next moves.',
    vi: 'M9/7 chặn được đòn đe dọa của Đỏ (X2.5) và giữ an toàn cho các quân trong những nước tới.',
  },
  'a07l4-03.r.f8-f2': {
    en: 'R6+6 meets Red\'s threat (R2+5), keeps your pieces safe and creates a threat of your own.',
    vi: 'X6.6 chặn được đòn đe dọa của Đỏ (X2.5), giữ an toàn cho các quân và tạo đòn đe dọa của riêng bạn.',
  },
  'a07l4-03.tempt': {
    en: 'P5+1 looks active: it takes a Soldier. But Red answers R2+5 and wins your Cannon.',
    vi: 'B5.1 trông tích cực: nó ăn được một Tốt. Nhưng Đỏ đáp X2.5 và ăn mất Pháo của bạn.',
  },
  'a07l4-03.hint': {
    en: 'What does Red threaten if you do nothing? Look at R2+5.',
    vi: 'Nếu bạn không làm gì, Đỏ đe dọa điều gì? Hãy xem nước X2.5.',
  },
  'a07l4-03.purpose': {
    en: 'Red was threatening R2+5. H9-7, R6+6 each stop it and lose nothing in the next moves.',
    vi: 'Đỏ đang đe dọa X2.5. M9/7, X6.6 đều chặn được và không mất gì trong những nước tới.',
  },
  'a07l4-03.key': {
    en: 'After H9-7, Red\'s best reply is P5+1, and your pieces stay safe.',
    vi: 'Sau M9/7, nước đáp tốt nhất của Đỏ là B5.1, và các quân của bạn vẫn an toàn.',
  },
  'a07l4-03.error': {
    en: 'That move does not stop Red\'s plan: R2+5 or its follow-up wins material within two moves. Find a safe move that meets this threat: protect the target, move it out of the attack, or block Red\'s line, then check Red\'s reply.',
    vi: 'Nước đó không chặn được kế hoạch của Đỏ: X2.5 hoặc nước tiếp theo ăn được quân trong hai nước. Hãy tìm nước an toàn chặn đòn này: bảo vệ quân bị nhắm, đưa nó ra khỏi đòn đánh, hoặc chặn đường của Đỏ, rồi kiểm tra nước đáp của Đỏ.',
  },
  'a07l4-04.r.h2-e2': {
    en: 'C8=5 meets Red\'s threat (C5=2), keeps your pieces safe and creates a threat of your own.',
    vi: 'P8-5 chặn được đòn đe dọa của Đỏ (P5-2), giữ an toàn cho các quân và tạo đòn đe dọa của riêng bạn.',
  },
  'a07l4-04.r.h2-h6': {
    en: 'C8-4 meets Red\'s threat (C5=2) and keeps your pieces safe for the next moves.',
    vi: 'P8/4 chặn được đòn đe dọa của Đỏ (P5-2) và giữ an toàn cho các quân trong những nước tới.',
  },
  'a07l4-04.tempt': {
    en: 'C5+4 looks active: it takes a Soldier with check. But Red answers H7+5 and wins your Cannon.',
    vi: 'P5.4 trông tích cực: nó ăn một Tốt và chiếu tướng. Nhưng Đỏ đáp M7.5 và ăn mất Pháo của bạn.',
  },
  'a07l4-04.purpose': {
    en: 'Red was threatening C5=2. C8=5, C8-4 each stop it and lose nothing in the next moves.',
    vi: 'Đỏ đang đe dọa P5-2. P8-5, P8/4 đều chặn được và không mất gì trong những nước tới.',
  },
  'a07l4-04.key': {
    en: 'After C8=5, Red\'s best reply is E7+5, and your pieces stay safe.',
    vi: 'Sau P8-5, nước đáp tốt nhất của Đỏ là T7.5, và các quân của bạn vẫn an toàn.',
  },
  'a07l4-04.error': {
    en: 'That move does not stop Red\'s plan: C5=2 or its follow-up wins material within two moves. Find a safe move that meets this threat: protect the target, move it out of the attack, or block Red\'s line, then check Red\'s reply.',
    vi: 'Nước đó không chặn được kế hoạch của Đỏ: P5-2 hoặc nước tiếp theo ăn được quân trong hai nước. Hãy tìm nước an toàn chặn đòn này: bảo vệ quân bị nhắm, đưa nó ra khỏi đòn đánh, hoặc chặn đường của Đỏ, rồi kiểm tra nước đáp của Đỏ.',
  },
  'a07l4-05.purpose': {
    en: 'Red had no mate at once, but threatened mate in two, starting with R8+9. R1=2, R1=3, R1-2, C3=2, C3-1, K4=5 each stop it.',
    vi: 'Đỏ chưa chiếu bí ngay được, nhưng đe dọa chiếu bí sau hai nước, bắt đầu bằng X8.9. X1-2, X1-3, X1/2, P3-2, P3/1, Tg4-5 đều chặn được.',
  },
  'a07l4-05.key': {
    en: 'After R1-2, Red\'s best reply is C5=6, and no mate follows within two moves.',
    vi: 'Sau X1/2, nước đáp tốt nhất của Đỏ là P5-6, và không có đòn chiếu bí trong hai nước.',
  },
  'a07l4-05.error': {
    en: 'There is no mate in one, but that move does not stop the mate in two: Red plays R8+9 (or another first move) and mates next move. Defend before the threat is immediate.',
    vi: 'Không có đòn chiếu bí một nước, nhưng nước đó không chặn được đòn chiếu bí hai nước: Đỏ đi X8.9 (hoặc một nước đầu khác) rồi chiếu bí ở nước sau. Hãy phòng thủ trước khi đòn đe dọa đến sát.',
  },
  'a07l4-05.tempt': {
    en: 'P7+1 looks safe: it loses no material and allows no mate in one. But Red plays R8+9 and mates next move.',
    vi: 'B7.1 trông an toàn: không mất quân và không để bị chiếu bí ngay. Nhưng Đỏ đi X8.9 rồi chiếu bí ở nước sau.',
  },
  'a07l4-06.purpose': {
    en: 'Red had no mate at once, but threatened mate in two, starting with C6-4. C4=5, C4-1, C4-3, C4-4, H3+4, R1=4, C2+4, C2+5, R9=8 each stop it.',
    vi: 'Đỏ chưa chiếu bí ngay được, nhưng đe dọa chiếu bí sau hai nước, bắt đầu bằng P6/4. P4-5, P4/1, P4/3, P4/4, M3.4, X1-4, P2.4, P2.5, X9-8 đều chặn được.',
  },
  'a07l4-06.key': {
    en: 'After C4-1, Red\'s best reply is E7+5, and no mate follows within two moves.',
    vi: 'Sau P4/1, nước đáp tốt nhất của Đỏ là T7.5, và không có đòn chiếu bí trong hai nước.',
  },
  'a07l4-06.error': {
    en: 'There is no mate in one, but that move does not stop the mate in two: Red plays C6-4 (or another first move) and mates next move. Defend before the threat is immediate.',
    vi: 'Không có đòn chiếu bí một nước, nhưng nước đó không chặn được đòn chiếu bí hai nước: Đỏ đi P6/4 (hoặc một nước đầu khác) rồi chiếu bí ở nước sau. Hãy phòng thủ trước khi đòn đe dọa đến sát.',
  },
  'a07l4-06.tempt': {
    en: 'C4=9 wins a Soldier and allows no mate in one. But Red plays C6-4 and mates next move.',
    vi: 'P4-9 ăn được một Tốt và không để bị chiếu bí ngay. Nhưng Đỏ đi P6/4 rồi chiếu bí ở nước sau.',
  },
  'a07-g1.n1.h4-e4': {
    en: '+C=5 meets Red\'s threat (H3+2) and keeps your pieces safe; Red answers C5=4.',
    vi: 'Pt-5 chặn được đòn đe dọa của Đỏ (M3.2) và giữ an toàn cho các quân; Đỏ đáp P5-4.',
  },
  'a07-g1.n1.h6-g6': {
    en: '-C=7 meets Red\'s threat (H3+2) and keeps your pieces safe; Red answers R9=2.',
    vi: 'Ps-7 chặn được đòn đe dọa của Đỏ (M3.2) và giữ an toàn cho các quân; Đỏ đáp X9-2.',
  },
  'a07-g1.n1.tempt': {
    en: '-C-1 looks solid, but Red answers P5+1 and wins material within two moves.',
    vi: 'Ps/1 trông chắc chắn, nhưng Đỏ đáp B5.1 và ăn được quân trong vòng hai nước.',
  },
  'a07-g1.n1.h4-e4.reply': {
    en: 'Red answers C5=4 and now threatens H3+2.',
    vi: 'Đỏ đáp P5-4 và giờ đe dọa M3.2.',
  },
  'a07-g1.n2.h6-g6': {
    en: 'C8=7 meets Red\'s threat (H3+2) and keeps your pieces safe; Red answers R9=4.',
    vi: 'P8-7 chặn được đòn đe dọa của Đỏ (M3.2) và giữ an toàn cho các quân; Đỏ đáp X9-4.',
  },
  'a07-g1.n2.tempt': {
    en: 'C8-1 looks solid, but Red answers H3+4 and wins material within two moves.',
    vi: 'P8/1 trông chắc chắn, nhưng Đỏ đáp M3.4 và ăn được quân trong vòng hai nước.',
  },
  'a07-g1.n2.h6-g6.reply': {
    en: 'Red answers R9=4 and now threatens C4+7.',
    vi: 'Đỏ đáp X9-4 và giờ đe dọa P4.7.',
  },
  'a07-g1.n3.g3-h3': {
    en: 'Counterplay: P7=8 keeps your pieces safe and now you threaten C7+6.',
    vi: 'Phản công: B7-8 giữ an toàn cho các quân và giờ bạn đe dọa P7.6.',
  },
  'a07-g1.n3.tempt': {
    en: 'A4+5 looks solid, but Red answers R4+1 and wins material within two moves.',
    vi: 'S4.5 trông chắc chắn, nhưng Đỏ đáp X4.1 và ăn được quân trong vòng hai nước.',
  },
  'a07-g1.n1.h6-g6.reply': {
    en: 'Red answers R9=2 and now threatens R2-1.',
    vi: 'Đỏ đáp X9-2 và giờ đe dọa X2/1.',
  },
  'a07-g1.n4.h4-e4': {
    en: 'C8=5 meets Red\'s threat (R2-1) and keeps your pieces safe; Red answers A6+5.',
    vi: 'P8-5 chặn được đòn đe dọa của Đỏ (X2/1) và giữ an toàn cho các quân; Đỏ đáp S6.5.',
  },
  'a07-g1.n4.h4-e4.reply': {
    en: 'Red answers A6+5 and now threatens R2+4.',
    vi: 'Đỏ đáp S6.5 và giờ đe dọa X2.4.',
  },
  'a07-g1.n5.b7-b2': {
    en: 'Counterplay: R2+5 keeps your pieces safe and now you threaten R2=3.',
    vi: 'Phản công: X2.5 giữ an toàn cho các quân và giờ bạn đe dọa X2-3.',
  },
  'a07-g1.n5.tempt': {
    en: 'P7=6 creates a threat, but Red answers H3+5 and wins a Soldier.',
    vi: 'B7-6 tạo được đòn đe dọa, nhưng Đỏ đáp M3.5 và ăn được một Tốt.',
  },
  // ---------- Basic placement pool pb and pb-g (S3.4.a) ----------
  'pb.p.moves.general': { en: 'Tap every point your General can move to.', vi: 'Chạm vào mọi điểm Tướng của bạn có thể đi tới.' },
  'pb.p.moves.advisor': { en: 'Tap every point your Advisor can move to.', vi: 'Chạm vào mọi điểm Sĩ của bạn có thể đi tới.' },
  'pb.p.moves.elephant': { en: 'Tap every point your Elephant can move to.', vi: 'Chạm vào mọi điểm Tượng của bạn có thể đi tới.' },
  'pb.p.moves.chariot': { en: 'Tap every point your Chariot can move to.', vi: 'Chạm vào mọi điểm Xe của bạn có thể đi tới.' },
  'pb.p.moves.horse': { en: 'Tap every point your Horse can move to.', vi: 'Chạm vào mọi điểm Mã của bạn có thể đi tới.' },
  'pb.p.moves.cannon': { en: 'Tap every point your Cannon can move to or capture on.', vi: 'Chạm vào mọi điểm Pháo của bạn có thể đi tới hoặc ăn quân.' },
  'pb.p.moves.soldier': { en: 'Tap every point your Soldier can move to.', vi: 'Chạm vào mọi điểm Tốt của bạn có thể đi tới.' },
  'pb.p.checkGeneral': { en: 'Your General is in check. Tap every point it can move to.', vi: 'Tướng của bạn đang bị chiếu. Chạm vào mọi điểm Tướng có thể đi tới.' },
  'pb.p.attacked.black': { en: 'Tap every Black piece you can capture now.', vi: 'Chạm vào mọi quân Đen mà bạn ăn được ngay bây giờ.' },
  'pb.p.attacked.red': { en: 'Tap every Red piece you can capture now.', vi: 'Chạm vào mọi quân Đỏ mà bạn ăn được ngay bây giờ.' },
  'pb.p.hanging.black': { en: 'Tap every Black piece you can capture for free (nothing can take back).', vi: 'Chạm vào mọi quân Đen mà bạn ăn được không mất gì (không quân nào ăn lại được).' },
  'pb.p.hanging.red': { en: 'Tap every Red piece you can capture for free (nothing can take back).', vi: 'Chạm vào mọi quân Đỏ mà bạn ăn được không mất gì (không quân nào ăn lại được).' },
  'pb.p.capture': { en: 'Find the best capture.', vi: 'Hãy tìm nước ăn quân tốt nhất.' },
  'pb.p.count': { en: 'Win material with a capture. Count the recapture.', vi: 'Hãy ăn quân để được lợi. Nhớ đếm nước ăn lại.' },
  'pb.p.escape': { en: 'Get out of check without losing anything.', vi: 'Hãy thoát chiếu mà không mất quân.' },
  'pb.p.mate1': { en: 'Checkmate in one move.', vi: 'Chiếu bí trong một nước.' },
  'pb.p.win1': { en: 'Win the game in one move.', vi: 'Hãy thắng ván cờ trong một nước.' },
  'pb.p.save': { en: 'One of your pieces is under attack. Save it without losing anything.', vi: 'Một quân của bạn đang bị tấn công. Hãy cứu nó mà không mất gì.' },
  'pb.p.missing': { en: 'One piece is missing from your army. Tap the point where it starts.', vi: 'Quân của bạn thiếu một quân. Chạm vào điểm mà quân đó đứng lúc đầu.' },
  'pb.p.threat': { en: 'Your opponent has just moved. Tap every one of your pieces that your opponent can capture now.', vi: 'Đối phương vừa đi. Chạm vào mọi quân của bạn mà đối phương ăn được ngay bây giờ.' },
  'pb.p.ahead': { en: 'You are ahead in material. Choose the best safe move.', vi: 'Bạn đang hơn quân. Hãy chọn nước đi an toàn tốt nhất.' },
  'pb.p.behind': { en: 'You are behind in material. Choose the best safe move.', vi: 'Bạn đang kém quân. Hãy chọn nước đi an toàn tốt nhất.' },
  'pb.fb.capture.purpose': { en: 'Right: this capture wins the most. Count what you take, minus what you lose if your opponent takes back.', vi: 'Đúng: nước ăn này được lợi nhiều nhất. Hãy đếm quân bạn ăn được, trừ đi quân bạn mất nếu đối phương ăn lại.' },
  'pb.fb.capture.key': { en: 'After your opponent’s best reply you are still ahead in material.', vi: 'Sau nước đáp hay nhất của đối phương, bạn vẫn hơn quân.' },
  'pb.fb.capture.error': { en: 'Before you capture, ask two questions: what is the piece worth, and can your opponent take back?', vi: 'Trước khi ăn quân, hãy tự hỏi hai câu: quân đó giá trị bao nhiêu, và đối phương có ăn lại được không?' },
  'pb.t.capture': { en: 'That capture wins less: the piece is protected, or you give up more than you take.', vi: 'Nước ăn đó được ít hơn: quân đó được bảo vệ, hoặc bạn mất nhiều hơn số quân ăn được.' },
  'pb.fb.count.purpose': { en: 'Right: you counted the recapture, and this exchange leaves you ahead.', vi: 'Đúng: bạn đã đếm nước ăn lại, và cuộc đổi quân này giúp bạn được lợi.' },
  'pb.fb.count.key': { en: 'After your opponent’s best reply you are still ahead in material.', vi: 'Sau nước đáp hay nhất của đối phương, bạn vẫn hơn quân.' },
  'pb.fb.count.error': { en: 'Count both captures: the value you take, minus the value of your piece if it is taken back.', vi: 'Hãy đếm cả hai nước ăn: giá trị quân bạn ăn, trừ đi giá trị quân của bạn nếu nó bị ăn lại.' },
  'pb.t.count': { en: 'Your piece is taken back, and it is worth more than what you took: you lose material.', vi: 'Quân của bạn bị ăn lại, và nó giá trị hơn quân bạn đã ăn: bạn bị thiệt quân.' },
  'pb.fb.escape.purpose': { en: 'Right: your General is out of check, and your opponent cannot win material at once.', vi: 'Đúng: Tướng của bạn đã thoát chiếu, và đối phương không thể ăn lợi quân ngay.' },
  'pb.fb.escape.key': { en: 'Your opponent has no capture that wins material and no mate in one.', vi: 'Đối phương không có nước ăn quân nào được lợi và không chiếu bí được trong một nước.' },
  'pb.fb.escape.error': { en: 'List every way out of check: move the General, block, or capture the checking piece. Then pick one that leaves nothing to be taken.', vi: 'Hãy kể ra mọi cách thoát chiếu: đi Tướng, cản, hoặc ăn quân đang chiếu. Rồi chọn cách không để quân nào bị ăn.' },
  'pb.t.escape': { en: 'This gets out of check, but your opponent then wins material or gives mate.', vi: 'Nước này thoát được chiếu, nhưng sau đó đối phương ăn lợi quân hoặc chiếu bí.' },
  'pb.fb.save.purpose': { en: 'Right: your attacked piece is safe now, and nothing else can be taken for free.', vi: 'Đúng: quân bị tấn công của bạn giờ đã an toàn, và không quân nào khác bị ăn không.' },
  'pb.fb.save.key': { en: 'Your opponent has no capture that wins material.', vi: 'Đối phương không có nước ăn quân nào được lợi.' },
  'pb.fb.save.error': { en: 'Find the attacked piece, then move it away, protect it with a cheaper piece, or block the attack.', vi: 'Hãy tìm quân bị tấn công, rồi đưa nó đi, bảo vệ nó bằng một quân rẻ hơn, hoặc cản đường tấn công.' },
  'pb.t.save': { en: 'After this move your opponent still wins material: the attacked piece is not saved.', vi: 'Sau nước này đối phương vẫn ăn lợi quân: quân bị tấn công chưa được cứu.' },
  'pb.fb.mate1.purpose': { en: 'Right: checkmate. The General is in check and has no legal move.', vi: 'Đúng: chiếu bí. Tướng bị chiếu và không còn nước đi hợp lệ.' },
  'pb.fb.mate1.key': { en: 'Your opponent has no legal move: the game is over.', vi: 'Đối phương không còn nước đi hợp lệ: ván cờ kết thúc.' },
  'pb.fb.mate1.error': { en: 'A mate must leave the General no way out: check every point it could go to, every block and every capture.', vi: 'Chiếu bí phải khiến Tướng không còn đường thoát: hãy kiểm tra mọi điểm Tướng có thể đi, mọi nước cản và mọi nước ăn quân.' },
  'pb.t.mate1': { en: 'That gives check, but your opponent can still get out of it.', vi: 'Nước đó chiếu, nhưng đối phương vẫn thoát được.' },
  'pb.fb.win1.purpose': { en: 'Right: this move wins the game at once.', vi: 'Đúng: nước này thắng ván cờ ngay.' },
  'pb.fb.win1.key': { en: 'Your opponent has no legal move left.', vi: 'Đối phương không còn nước đi hợp lệ nào.' },
  'pb.fb.win1.error': { en: 'Look for a move after which your opponent has no legal move: checkmate, or no move at all.', vi: 'Hãy tìm một nước mà sau đó đối phương không còn nước đi hợp lệ: chiếu bí, hoặc hết nước đi.' },
  'pb.t.win1': { en: 'That gives check, but your opponent can still answer it, so the game goes on.', vi: 'Nước đó chiếu, nhưng đối phương vẫn đỡ được, nên ván cờ tiếp tục.' },
  'pb.fb.nota.purpose': { en: 'Right: you read the written move: the piece letter, the file it stands on (counted from your right), the sign and the number.', vi: 'Đúng: bạn đã đọc đúng nước được ghi: chữ cái của quân, cột quân đó đang đứng (đếm từ bên phải của bạn), dấu và con số.' },
  'pb.fb.nota.key': { en: 'Your opponent’s reply wins nothing: the written move is also safe here.', vi: 'Nước đáp của đối phương không được lợi gì: nước được ghi cũng an toàn ở đây.' },
  'pb.fb.nota.error': { en: 'Read the notation in order: the piece letter, its file counted from your own right, then the sign (+ forward, - back, = across) and the number.', vi: 'Hãy đọc ký hiệu theo thứ tự: chữ cái của quân, cột của quân đếm từ bên phải của bạn, rồi dấu (. tiến, / thoái, - bình) và con số.' },
  'pb.t.nota': { en: 'Close, but not the written move: check the file the piece stands on (counted from your right) and the sign.', vi: 'Gần đúng, nhưng không phải nước được ghi: hãy xem lại cột quân đó đang đứng (đếm từ bên phải của bạn) và dấu.' },
  'pb.r.nota': { en: 'Right: that is the written move.', vi: 'Đúng: đó chính là nước được ghi.' },
  'pb.fb.ahead.purpose': { en: 'Right: an even trade while you are ahead. With fewer pieces left, your extra piece counts for more.', vi: 'Đúng: một cuộc đổi ngang khi bạn đang hơn quân. Còn ít quân hơn thì quân hơn của bạn càng có giá trị.' },
  'pb.fb.ahead.key': { en: 'Your opponent takes back, and you are still the same amount ahead.', vi: 'Đối phương ăn lại, và bạn vẫn hơn đúng bằng ấy quân.' },
  'pb.fb.ahead.error': { en: 'When you are ahead, trades of equal value bring you closer to a win: look for a protected piece of yours that can take an equal one.', vi: 'Khi đang hơn quân, đổi ngang giúp bạn đến gần chiến thắng hơn: hãy tìm một quân được bảo vệ của bạn có thể ăn một quân ngang giá.' },
  'pb.t.ahead': { en: 'This keeps the Chariots on: when you are ahead, an even trade makes your extra piece count for more.', vi: 'Nước này giữ lại các quân Xe: khi đang hơn quân, đổi ngang giúp quân hơn của bạn có giá trị hơn.' },
  'pb.r.notrade': { en: 'Safe, but it does not trade pieces.', vi: 'An toàn, nhưng không đổi quân.' },
  'pb.fb.behind.purpose': { en: 'Right: nothing of yours can be captured, and the pieces stay on the board.', vi: 'Đúng: không quân nào của bạn bị ăn, và các quân vẫn còn trên bàn cờ.' },
  'pb.fb.behind.key': { en: 'Your opponent cannot start a trade on the next move.', vi: 'Ở nước tiếp theo đối phương không thể bắt đầu đổi quân.' },
  'pb.fb.behind.error': { en: 'When you are behind, avoid even trades: move or cover the attacked piece so your opponent has no capture.', vi: 'Khi đang kém quân, hãy tránh đổi ngang: đưa quân bị tấn công đi hoặc che chắn để đối phương không ăn được quân nào.' },
  'pb.t.behind': { en: 'This trades Chariots: when you are behind, every even trade makes it harder to come back.', vi: 'Nước này đổi Xe: khi đang kém quân, mỗi lần đổi ngang lại khiến bạn khó gỡ lại hơn.' },
  'pb.r.keepOn': { en: 'Good: after this move your opponent has no capture, and the pieces stay on.', vi: 'Tốt: sau nước này đối phương không ăn được quân nào, và các quân vẫn còn trên bàn cờ.' },
  'pb.r.behindOther': { en: 'Nothing is lost, but after this move your opponent can capture, so pieces may come off while you are behind.', vi: 'Chưa mất gì, nhưng sau nước này đối phương có thể ăn quân, nên các quân có thể bị đổi trong khi bạn đang kém quân.' },
  'pb-g1.p': { en: 'Placement game: play a whole game as Red against the training partner. Before every move ask what your opponent attacks and whether your move leaves anything hanging. The score counts your safety and your development, not the result.', vi: 'Ván xếp lớp: hãy chơi trọn một ván với bên Đỏ trước đối thủ luyện tập. Trước mỗi nước, hãy hỏi đối phương đang tấn công gì và nước của bạn có để quân nào bị bỏ ngỏ không. Điểm số tính sự an toàn và việc ra quân của bạn, không tính kết quả.' },
  'pb-g2.p': { en: 'Placement game: Red has opened with the central Cannon. Play the rest of the game as Black against the training partner. Before every move ask what your opponent attacks and whether your move leaves anything hanging. The score counts your safety and your development, not the result.', vi: 'Ván xếp lớp: bên Đỏ đã khai cuộc bằng Pháo đầu. Hãy chơi tiếp ván cờ với bên Đen trước đối thủ luyện tập. Trước mỗi nước, hãy hỏi đối phương đang tấn công gì và nước của bạn có để quân nào bị bỏ ngỏ không. Điểm số tính sự an toàn và việc ra quân của bạn, không tính kết quả.' },
  'pb-04.prompt': { en: 'Play C8=7.', vi: 'Hãy đi P8-7.' },
  'pb-05.prompt': { en: 'Play H3-2.', vi: 'Hãy đi M3/2.' },
  'pb-06.prompt': { en: 'Play C8-1.', vi: 'Hãy đi P8/1.' },
  // ---------- end pb ----------
  // ---------- Basic level exam xb (S3.4.b) ----------
  'xb-g1.p': {
    en: 'Level exam game: play a whole game as Red against the training partner. Before every move ask what your opponent attacks and whether your move leaves anything hanging. The score counts your safety and your development, not the result.',
    vi: 'Ván thi cấp độ: hãy chơi trọn một ván với bên Đỏ trước đối thủ luyện tập. Trước mỗi nước, hãy hỏi đối phương đang tấn công gì và nước của bạn có để quân nào bị bỏ ngỏ không. Điểm số tính sự an toàn và việc ra quân của bạn, không tính kết quả.',
  },
  'xb-g2.p': {
    en: 'Level exam game: Red has opened with a Horse. Play the rest of the game as Black against the training partner. Before every move ask what your opponent attacks and whether your move leaves anything hanging. The score counts your safety and your development, not the result.',
    vi: 'Ván thi cấp độ: bên Đỏ đã khai cuộc bằng một nước Mã. Hãy chơi tiếp ván cờ với bên Đen trước đối thủ luyện tập. Trước mỗi nước, hãy hỏi đối phương đang tấn công gì và nước của bạn có để quân nào bị bỏ ngỏ không. Điểm số tính sự an toàn và việc ra quân của bạn, không tính kết quả.',
  },
  'xb-g3.p': {
    en: 'Level exam: hold the position. Your opponent is attacking. Do not lose material for nothing, and create a threat of your own when you can. The task ends when you have held the attack and made your threat.',
    vi: 'Bài thi cấp độ: giữ thế cờ. Đối phương đang tấn công. Đừng để mất quân vô ích, và hãy tạo đòn đe dọa của riêng bạn khi có thể. Nhiệm vụ kết thúc khi bạn đã giữ vững trước đòn tấn công và tạo được đòn đe dọa.',
  },
  'xb-g4.p': {
    en: 'Level exam: hold the position. Your opponent is attacking. Do not lose material for nothing, and create a threat of your own when you can. The task ends when you have held the attack and made your threat.',
    vi: 'Bài thi cấp độ: giữ thế cờ. Đối phương đang tấn công. Đừng để mất quân vô ích, và hãy tạo đòn đe dọa của riêng bạn khi có thể. Nhiệm vụ kết thúc khi bạn đã giữ vững trước đòn tấn công và tạo được đòn đe dọa.',
  },
  'xb-hold.reply': { en: 'Your opponent replies.', vi: 'Đối phương đáp lại.' },
  'xb-hold.done': {
    en: 'You held the attack and created a threat of your own.',
    vi: 'Bạn đã giữ vững trước đòn tấn công và tạo được đòn đe dọa của riêng mình.',
  },
  'xb.r.counter': {
    en: 'Good: nothing of yours can be taken for free, and your move threatens something of your opponent\'s.',
    vi: 'Tốt: không quân nào của bạn bị ăn không, và nước đi của bạn đe dọa một quân của đối phương.',
  },
  'xb.r.nocounter': {
    en: 'Safe, but it creates no threat of your own: your opponent keeps the initiative. Look for the safe move that also threatens something.',
    vi: 'An toàn, nhưng không tạo đòn đe dọa nào: đối phương vẫn giữ thế chủ động. Hãy tìm nước an toàn đồng thời đe dọa được quân đối phương.',
  },
  'xb-r1.p': {
    en: 'Look back at this game. Find the move where it turned against you, play a better move there, and say what went wrong.',
    vi: 'Hãy xem lại ván cờ này. Tìm nước bước ngoặt làm ván cờ chuyển sang bất lợi cho bạn, đi một nước tốt hơn ở đó, và cho biết điều gì đã sai.',
  },
  'xb-r1.tp': {
    en: 'The Chariot on file 1 moved away, so the Horse on file 2 was no longer defended and the Cannon took it for free: an allowed loss.',
    vi: 'Xe ở cột 1 rời đi nên Mã ở cột 2 không còn được bảo vệ và Pháo ăn không: để mất quân.',
  },
  // ---------- end xb ----------
  // ---------- New course: i01 "Piece activity and coordination" (S3.5.a; lessons i01l1–i01l3, task i01-g1 + check pool i01-check; pilot items i01-c01 / i01-c02 above, S2.16) ----------
  'i01.title': { en: 'Piece activity and coordination', vi: 'Quân hoạt động và phối hợp' },
  'i01.desc': {
    en: 'Find your least active piece, improve it safely, and place your pieces so that they help each other instead of standing in each other’s way.',
    vi: 'Tìm quân kém hoạt động nhất của bạn, cải thiện nó một cách an toàn, và đặt các quân sao cho chúng giúp nhau thay vì cản đường nhau.',
  },
  'i01l1.title': { en: 'Active and passive pieces', vi: 'Quân hoạt động và quân thụ động' },
  'i01l2.title': { en: 'Pieces that work together', vi: 'Các quân phối hợp với nhau' },
  'i01l3.title': { en: 'Activate safely', vi: 'Hoạt động hóa một cách an toàn' },
  'i01.ss.red': {
    en: 'Red to move. Count the moves of each Chariot, Horse and Cannon. Tap the piece with the fewest moves.',
    vi: 'Đỏ đi. Hãy đếm số nước đi của từng Xe, Mã và Pháo. Chạm vào quân có ít nước đi nhất.',
  },
  'i01.ss.black': {
    en: 'Black to move. Count the moves of each Chariot, Horse and Cannon. Tap the piece with the fewest moves.',
    vi: 'Đen đi. Hãy đếm số nước đi của từng Xe, Mã và Pháo. Chạm vào quân có ít nước đi nhất.',
  },
  'i01.p.act': {
    en: 'One of your pieces has very few moves. Find a quiet move that gives it more room, without leaving anything to be taken.',
    vi: 'Một quân của bạn có rất ít nước đi. Hãy tìm một nước đi êm giúp nó có thêm chỗ, mà không để quân nào bị ăn.',
  },
  'i01.p.act0': { en: 'Your move. Improve your position without losing material.', vi: 'Đến lượt bạn. Hãy cải thiện thế cờ mà không mất quân.' },
  'i01.p.team': {
    en: 'One of your pieces has few moves, and another one has a long open line. Give the first piece room without taking moves away from the second, and without losing material.',
    vi: 'Một quân của bạn có ít nước đi, còn một quân khác có đường đi dài và thông. Hãy cho quân thứ nhất thêm chỗ mà không lấy bớt nước đi của quân thứ hai, và không mất quân.',
  },
  'i01.p.team0': {
    en: 'Your move. Bring your least active piece into play without taking moves away from your other pieces, and without losing material.',
    vi: 'Đến lượt bạn. Hãy đưa quân kém hoạt động nhất vào cuộc mà không lấy bớt nước đi của các quân khác, và không mất quân.',
  },
  'i01.p.safe': {
    en: 'Several moves look active here. Find the move that gives your least active piece room without losing material.',
    vi: 'Ở đây có vài nước trông rất tích cực. Hãy tìm nước giúp quân kém hoạt động nhất có thêm chỗ mà không mất quân.',
  },
  'i01.c.team': {
    en: 'Which move gives your least active piece room without taking moves away from your other piece, and without losing material?',
    vi: 'Nước nào giúp quân kém hoạt động nhất của bạn có thêm chỗ mà không lấy bớt nước đi của quân kia, và không mất quân?',
  },
  'i01.c.safe': {
    en: 'Which move gives your least active piece room without losing material?',
    vi: 'Nước nào giúp quân kém hoạt động nhất của bạn có thêm chỗ mà không mất quân?',
  },
  'i01.h.act': {
    en: 'Count each piece’s moves. Find the piece with the fewest, then look for a move that frees it: move it, or move the piece that is in its way.',
    vi: 'Hãy đếm số nước đi của từng quân. Tìm quân có ít nhất, rồi tìm nước giải phóng nó: đi chính nó, hoặc đi quân đang cản đường nó.',
  },
  'i01.h.team': {
    en: 'Find the piece with the fewest moves and the piece with a long line. Choose a move that frees the first one and stays off the second one’s line.',
    vi: 'Hãy tìm quân có ít nước đi nhất và quân có đường đi dài. Chọn nước giải phóng quân thứ nhất mà không đứng vào đường đi của quân thứ hai.',
  },
  'i01.h.safe': {
    en: 'A move that goes far forward can look active. Ask whether the piece can be taken there, and free the piece where it is safe.',
    vi: 'Một nước đi tiến xa có thể trông tích cực. Hãy hỏi quân có bị ăn ở đó không, và giải phóng quân ở nơi an toàn.',
  },
  'i01.r.good': {
    en: 'Good: your least active piece gets more room, and nothing of yours can be taken for free.',
    vi: 'Tốt: quân kém hoạt động nhất của bạn có thêm chỗ, và không quân nào của bạn bị ăn không.',
  },
  'i01.r.team': {
    en: 'Good: the piece gets room, your other piece keeps all its moves, and nothing can be taken for free.',
    vi: 'Tốt: quân đó có thêm chỗ, quân kia giữ nguyên mọi nước đi, và không quân nào bị ăn không.',
  },
  'i01.r.loses': { en: 'That loses material at once.', vi: 'Nước đó mất quân ngay.' },
  'i01.r.later': {
    en: 'Nothing is lost at once, but after the best replies you are down material.',
    vi: 'Chưa mất gì ngay, nhưng sau các nước đáp hay nhất, bạn bị thiệt quân.',
  },
  'i01.r.trade': {
    en: 'Nothing is lost at once, but after the best replies a trade leaves you slightly behind.',
    vi: 'Chưa mất gì ngay, nhưng sau các nước đáp hay nhất, một cuộc đổi quân khiến bạn thiệt một chút.',
  },
  'i01.r.risky': {
    en: 'Nothing is left hanging at once, but a few moves later you lose material.',
    vi: 'Chưa có quân nào bị bỏ ngỏ ngay, nhưng vài nước sau bạn bị mất quân.',
  },
  'i01.r.nogain': { en: 'Safe, but your least active piece still has few moves.', vi: 'An toàn, nhưng quân kém hoạt động nhất của bạn vẫn có ít nước đi.' },
  'i01.r.nogain.b': {
    en: 'Safe, but it does not give the piece enough room while keeping the other piece’s moves.',
    vi: 'An toàn, nhưng nước này không cho quân đó đủ chỗ mà vẫn giữ nguyên các nước đi của quân kia.',
  },
  'i01.r.blocks': {
    en: 'The piece gets room, but it steps onto the line of your other piece and takes moves away from it.',
    vi: 'Quân đó có thêm chỗ, nhưng nó bước vào đường đi của quân kia và lấy bớt nước đi của quân ấy.',
  },
  'i01.fb.a.purpose': {
    en: 'Your least active piece gets more room, and nothing of yours can be taken for free.',
    vi: 'Quân kém hoạt động nhất của bạn có thêm chỗ, và không quân nào của bạn bị ăn không.',
  },
  'i01.fb.a.key': { en: 'Your opponent’s best reply wins nothing.', vi: 'Nước đáp tốt nhất của đối phương không ăn được gì.' },
  'i01.fb.a.error': {
    en: 'Look for the piece with the fewest moves. Free it by moving it, or by moving the piece in its way, and check that nothing is left to be taken.',
    vi: 'Hãy tìm quân có ít nước đi nhất. Giải phóng nó bằng cách đi chính nó, hoặc đi quân đang cản đường nó, và kiểm tra rằng không có quân nào bị bỏ lại để ăn.',
  },
  'i01.fb.b.purpose': {
    en: 'Your least active piece gets room, and your other piece keeps every move it had.',
    vi: 'Quân kém hoạt động nhất của bạn có thêm chỗ, và quân kia giữ nguyên mọi nước đi của nó.',
  },
  'i01.fb.b.key': { en: 'Your opponent’s best reply wins nothing.', vi: 'Nước đáp tốt nhất của đối phương không ăn được gì.' },
  'i01.fb.b.error': {
    en: 'Before you move, count the moves of the piece with the long line: a piece that steps onto that line takes moves away from it.',
    vi: 'Trước khi đi, hãy đếm số nước đi của quân có đường đi dài: một quân bước vào đường đó sẽ lấy bớt nước đi của nó.',
  },
  'i01.o.right': { en: 'Right: the piece gets more room, and nothing can be taken for free.', vi: 'Đúng: quân đó có thêm chỗ, và không quân nào bị ăn không.' },
  'i01.o.right.b': {
    en: 'Right: the piece gets room, and your other piece keeps its line.',
    vi: 'Đúng: quân đó có thêm chỗ, và quân kia giữ nguyên đường đi của nó.',
  },
  'i01.o.m1': {
    en: 'This sends a piece forward, but it loses material: advancing is not the same as being active.',
    vi: 'Nước này đẩy một quân lên cao, nhưng làm mất quân: tiến xa không có nghĩa là hoạt động.',
  },
  'i01.o.m2': {
    en: 'The piece gets room, but it blocks your other piece: two pieces on one line are not more active than one.',
    vi: 'Quân đó có thêm chỗ, nhưng nó cản quân kia: hai quân trên một đường không hoạt động hơn một quân.',
  },
  'i01.n.c.red': { en: 'Red to move. Which move is best?', vi: 'Đỏ đi. Nước nào là tốt nhất?' },
  'i01.n.c.black': { en: 'Black to move. Which move is best?', vi: 'Đen đi. Nước nào là tốt nhất?' },
  'i01l1-01.text': {
    en: 'Count the moves a piece can make. Here your Chariot on file 9 cannot move at all, while your Cannon on file 4 has 15. The piece with the fewest moves is the least active, and improving it is often the best quiet plan. A piece is active when it has room to move and points to reach, not when it stands far from home.',
    vi: 'Hãy đếm số nước đi của một quân. Ở đây Xe ở cột 9 của bạn không có nước đi nào, trong khi Pháo ở cột 4 có 15. Quân có ít nước đi nhất là quân kém hoạt động nhất, và cải thiện nó thường là kế hoạch êm tốt nhất. Một quân hoạt động khi nó có chỗ để đi và có điểm để tới, chứ không phải khi nó đứng xa nhà.',
  },
  'i01l1-02.x': {
    en: 'Moves each piece has: Horse (file 7): 1; Chariot (file 1): 3; Chariot (file 7): 4; Cannon (file 9): 4; Horse (file 4): 5; Cannon (file 2): 10. The Horse on file 7 has the fewest, so it is the least active piece.',
    vi: 'Số nước đi của từng quân: Mã (cột 7): 1; Xe (cột 1): 3; Xe (cột 7): 4; Pháo (cột 9): 4; Mã (cột 4): 5; Pháo (cột 2): 10. Mã ở cột 7 có ít nhất, nên là quân kém hoạt động nhất.',
  },
  'i01l1-03.x': {
    en: 'Moves each piece has: Horse (file 8): 0; Chariot (file 1): 2; Horse (file 2): 2; Chariot (file 9): 3; Cannon (file 8): 7; Cannon (file 6): 13. The Horse on file 8 has the fewest, so it is the least active piece.',
    vi: 'Số nước đi của từng quân: Mã (cột 8): 0; Xe (cột 1): 2; Mã (cột 2): 2; Xe (cột 9): 3; Pháo (cột 8): 7; Pháo (cột 6): 13. Mã ở cột 8 có ít nhất, nên là quân kém hoạt động nhất.',
  },
  'i01l1-04.tempt': {
    en: 'H6+5 looks active, but after P5+1 your opponent wins material. Advancing is not the same as being active.',
    vi: 'M6.5 trông tích cực, nhưng sau B5.1 đối phương ăn được quân. Tiến xa không có nghĩa là hoạt động.',
  },
  'i01l1-05.tempt': {
    en: 'R6+7 looks active, but after K5=4 your opponent wins material. Advancing is not the same as being active.',
    vi: 'X6.7 trông tích cực, nhưng sau Tg5-4 đối phương ăn được quân. Tiến xa không có nghĩa là hoạt động.',
  },
  'i01l1-06.tempt': {
    en: 'R1+2 looks active, but after C8+7 your opponent wins material. Advancing is not the same as being active.',
    vi: 'X1.2 trông tích cực, nhưng sau P8.7 đối phương ăn được quân. Tiến xa không có nghĩa là hoạt động.',
  },
  'i01l2-01.text': {
    en: 'Pieces should help each other, not stand in each other’s way. Your Chariot on file 8 has 11 moves along an open line. If the Cannon plays C7=8, it gets more room itself, but it steps onto that line and your Chariot falls to 7 moves. Two pieces on one line are not more active than one: bring the passive piece out without taking moves from the others.',
    vi: 'Các quân nên giúp nhau, không cản đường nhau. Xe ở cột 8 của bạn có 11 nước đi trên một đường thông. Nếu Pháo đi P7-8, bản thân nó có thêm chỗ, nhưng nó bước vào đường đó và Xe của bạn chỉ còn 7 nước đi. Hai quân trên một đường không hoạt động hơn một quân: hãy đưa quân thụ động ra mà không lấy bớt nước đi của các quân khác.',
  },
  'i01l2-04.tempt': {
    en: 'C6+5 gives that piece more moves, but it steps onto the line of your Cannon on file 4, which falls from 13 moves to 9. Two pieces in each other’s way are not more active than one.',
    vi: 'P6.5 giúp quân đó có thêm nước đi, nhưng nó bước vào đường đi của Pháo ở cột 4 của bạn, khiến quân này từ 13 nước còn 9 nước. Hai quân cản đường nhau không hoạt động hơn một quân.',
  },
  'i01l2-05.tempt': {
    en: 'R2+2 gives that piece more moves, but it steps onto the line of your Cannon on file 5, which falls from 8 moves to 6. Two pieces in each other’s way are not more active than one.',
    vi: 'X2.2 giúp quân đó có thêm nước đi, nhưng nó bước vào đường đi của Pháo ở cột 5 của bạn, khiến quân này từ 8 nước còn 6 nước. Hai quân cản đường nhau không hoạt động hơn một quân.',
  },
  'i01l2-06.tempt': {
    en: 'C4-1 gives that piece more moves, but it steps onto the line of your Chariot on file 2, which falls from 10 moves to 4. Two pieces in each other’s way are not more active than one.',
    vi: 'P4/1 giúp quân đó có thêm nước đi, nhưng nó bước vào đường đi của Xe ở cột 2 của bạn, khiến quân này từ 10 nước còn 4 nước. Hai quân cản đường nhau không hoạt động hơn một quân.',
  },
  'i01l3-01.text': {
    en: 'Moving a piece far forward does not make it active. After R9+3 the Chariot has 6 moves instead of 3, but a few moves later it loses material. Before you count a piece’s moves, check that it is safe on its new point: activate pieces where they cannot be attacked.',
    vi: 'Đưa một quân tiến thật xa không làm nó hoạt động. Sau X9.3, Xe có 6 nước đi thay vì 3, nhưng vài nước sau bạn bị mất quân. Trước khi đếm số nước đi của một quân, hãy kiểm tra nó có an toàn ở điểm mới không: hãy hoạt động hóa quân ở nơi chúng không bị tấn công.',
  },
  'i01l3-04.tempt': {
    en: 'C2+6 looks active, but after R8+1 your opponent wins material. Advancing is not the same as being active.',
    vi: 'P2.6 trông tích cực, nhưng sau X8.1 đối phương ăn được quân. Tiến xa không có nghĩa là hoạt động.',
  },
  'i01l3-05.tempt': {
    en: 'C8+6 looks active, but after R1=2 your opponent wins material. Advancing is not the same as being active.',
    vi: 'P8.6 trông tích cực, nhưng sau X1-2 đối phương ăn được quân. Tiến xa không có nghĩa là hoạt động.',
  },
  'i01l3-06.tempt': {
    en: 'H7+6 looks active, but after C2=4 your opponent wins material. Advancing is not the same as being active.',
    vi: 'M7.6 trông tích cực, nhưng sau P2-4 đối phương ăn được quân. Tiến xa không có nghĩa là hoạt động.',
  },
  'i01-g1.p': {
    en: 'Black to move. Over your next three moves, give your least active piece real room, then free the next passive piece, and then keep improving your pieces. Keep everything safe, and do not take moves away from the pieces you have already improved.',
    vi: 'Đen đi. Trong ba nước tới, hãy giúp quân kém hoạt động nhất có thêm chỗ thật sự, rồi giải phóng quân thụ động kế tiếp, rồi tiếp tục cải thiện các quân của bạn. Giữ an toàn cho mọi quân và đừng lấy bớt nước đi của các quân bạn đã cải thiện.',
  },
  'i01-g1.done': {
    en: 'Your passive pieces have real room now, and nothing was lost on the way.',
    vi: 'Các quân thụ động của bạn giờ đã có chỗ thật sự, và không mất gì trên đường đi.',
  },
  'i01-c03.tempt': {
    en: 'C8+8 looks active, but after R1=2 your opponent wins material. Advancing is not the same as being active.',
    vi: 'P8.8 trông tích cực, nhưng sau X1-2 đối phương ăn được quân. Tiến xa không có nghĩa là hoạt động.',
  },
  'i01-c04.tempt': {
    en: 'C6+5 looks active, but after R1=4 your opponent wins material. Advancing is not the same as being active.',
    vi: 'P6.5 trông tích cực, nhưng sau X1-4 đối phương ăn được quân. Tiến xa không có nghĩa là hoạt động.',
  },
  'i01-c05.x': {
    en: 'Moves each piece has: Chariot (file 9): 0; Horse (file 2): 2; Horse (file 8): 3; Cannon (file 9): 6; Cannon (file 5): 10; Chariot (file 4): 15. The Chariot on file 9 has the fewest, so it is the least active piece.',
    vi: 'Số nước đi của từng quân: Xe (cột 9): 0; Mã (cột 2): 2; Mã (cột 8): 3; Pháo (cột 9): 6; Pháo (cột 5): 10; Xe (cột 4): 15. Xe ở cột 9 có ít nhất, nên là quân kém hoạt động nhất.',
  },
  'i01-c06.tempt': {
    en: 'R1+2 looks active, but after C8+4 your opponent wins material. Advancing is not the same as being active.',
    vi: 'X1.2 trông tích cực, nhưng sau P8.4 đối phương ăn được quân. Tiến xa không có nghĩa là hoạt động.',
  },
  'i01-c07.tempt': {
    en: 'E7+5 gives that piece more moves, but it steps onto the line of your Cannon on file 6, which falls from 13 moves to 9. Two pieces in each other’s way are not more active than one.',
    vi: 'T7.5 giúp quân đó có thêm nước đi, nhưng nó bước vào đường đi của Pháo ở cột 6 của bạn, khiến quân này từ 13 nước còn 9 nước. Hai quân cản đường nhau không hoạt động hơn một quân.',
  },
  'i01-c08.tempt': {
    en: 'C2-7 gives that piece more moves, but it steps onto the line of your Chariot on file 2, which falls from 9 moves to 2. Two pieces in each other’s way are not more active than one.',
    vi: 'P2/7 giúp quân đó có thêm nước đi, nhưng nó bước vào đường đi của Xe ở cột 2 của bạn, khiến quân này từ 9 nước còn 2 nước. Hai quân cản đường nhau không hoạt động hơn một quân.',
  },
  'i01-c09.tempt': {
    en: 'H2+3 gives that piece more moves, but it steps onto the line of your Cannon on file 6, which falls from 11 moves to 8. Two pieces in each other’s way are not more active than one.',
    vi: 'M2.3 giúp quân đó có thêm nước đi, nhưng nó bước vào đường đi của Pháo ở cột 6 của bạn, khiến quân này từ 11 nước còn 8 nước. Hai quân cản đường nhau không hoạt động hơn một quân.',
  },
  'i01-c12.tempt': {
    en: 'R1+2 looks active, but after C8+5 your opponent wins material. Advancing is not the same as being active.',
    vi: 'X1.2 trông tích cực, nhưng sau P8.5 đối phương ăn được quân. Tiến xa không có nghĩa là hoạt động.',
  },
  'i01-c13.tempt': {
    en: 'H4+5 looks active, but after C4+4 your opponent wins material. Advancing is not the same as being active.',
    vi: 'M4.5 trông tích cực, nhưng sau P4.4 đối phương ăn được quân. Tiến xa không có nghĩa là hoạt động.',
  },
  'i01-c14.tempt': {
    en: 'R9+2 looks active, but after C2+3 your opponent wins material. Advancing is not the same as being active.',
    vi: 'X9.2 trông tích cực, nhưng sau P2.3 đối phương ăn được quân. Tiến xa không có nghĩa là hoạt động.',
  },
  // ---------- end i01 ----------
  // ---------- New course: i02 "Forks and pins" (S3.5.b; lessons i02l1–i02l3 + check pool i02-check) ----------
  'i02-c01.tempt': {
    en: 'A5+6 does not work: your opponent answers +R=6 and you lose material.',
    vi: 'S5.6 không hiệu quả: đối phương đáp Xt-6 và bạn mất quân.',
  },
  'i02-c01.x': {
    en: 'H5+6 attacks both Chariots at once. Your opponent can save only one of them, so you win the other.',
    vi: 'M5.6 cùng lúc tấn công cả hai quân Xe. Đối phương chỉ cứu được một quân, nên bạn ăn quân còn lại.',
  },
  'i02-c02.tempt': {
    en: 'P2+1 does not work: your opponent answers -C-1 and you win nothing.',
    vi: 'B2.1 không hiệu quả: đối phương đáp Ps/1 và bạn không thắng được gì.',
  },
  'i02-c02.x': {
    en: 'R1=2 attacks both Cannons at once. Your opponent can save only one of them, so you win the other.',
    vi: 'X1-2 cùng lúc tấn công cả hai quân Pháo. Đối phương chỉ cứu được một quân, nên bạn ăn quân còn lại.',
  },
  'i02-c03.tempt': {
    en: 'P3+1 does not work: your opponent answers H8+7 and you lose material.',
    vi: 'B3.1 không hiệu quả: đối phương đáp M8.7 và bạn mất quân.',
  },
  'i02-c03.x': {
    en: 'P3=2 attacks both Horses at once. Your opponent can save only one of them, so you win the other.',
    vi: 'B3-2 cùng lúc tấn công cả hai quân Mã. Đối phương chỉ cứu được một quân, nên bạn ăn quân còn lại.',
  },
  'i02-c06.x': {
    en: 'Your Chariot is the only piece between your General and the enemy Chariot. If it stepped off the file, your General would be attacked. So it can only move along the file: 4 points, including the capture of the piece that pins it.',
    vi: 'Xe của bạn là quân duy nhất giữa Tướng của bạn và quân Xe của đối phương. Nếu nó rời khỏi cột, Tướng của bạn sẽ bị chiếu. Vì vậy nó chỉ đi được dọc theo cột: 4 điểm, kể cả ăn quân đang ghim nó.',
  },
  'i02-c07.x': {
    en: 'Your Cannon is the only piece between the two Generals. If it stepped off the file, the Generals would face each other. So it can only move along the file: 4 points.',
    vi: 'Quân Pháo của bạn là quân duy nhất giữa hai Tướng. Nếu nó rời khỏi cột, hai Tướng sẽ đối mặt nhau. Vì vậy nó chỉ đi được dọc theo cột: 4 điểm.',
  },
  'i02-c08.x': {
    en: 'Two of your pieces stand between your General and the enemy Cannon. If the Chariot stepped off the file, the other piece would be the only screen and the Cannon would attack your General. So it can only move along the file: 3 points.',
    vi: 'Hai quân của bạn đứng giữa Tướng của bạn và Pháo đối phương. Nếu quân Xe rời khỏi cột, quân kia sẽ là ngòi duy nhất và Pháo sẽ chiếu Tướng của bạn. Vì vậy nó chỉ đi được dọc theo cột: 3 điểm.',
  },
  'i02-c09.x': {
    en: 'Your Chariot is the only piece between your General and the enemy Chariot. If it stepped off the file, your General would be attacked. So it can only move along the file: 5 points, including the capture of the piece that pins it.',
    vi: 'Xe của bạn là quân duy nhất giữa Tướng của bạn và quân Xe của đối phương. Nếu nó rời khỏi cột, Tướng của bạn sẽ bị chiếu. Vì vậy nó chỉ đi được dọc theo cột: 5 điểm, kể cả ăn quân đang ghim nó.',
  },
  'i02-c10.tempt': {
    en: 'H4+6 does not work: your opponent answers C8=4 and you win nothing.',
    vi: 'M4.6 không hiệu quả: đối phương đáp P8-4 và bạn không thắng được gì.',
  },
  'i02-c10.x': {
    en: 'R1-2 gives check. If your opponent blocks it, the blocking piece is pinned: if it left its line, its General would be attacked by your Chariot, so it cannot run away and you take it next move. If the General steps aside instead, you still win material.',
    vi: 'X1/2 chiếu. Nếu đối phương chặn, quân chặn bị ghim: nếu nó rời đường của mình, Tướng của nó sẽ bị chiếu bởi Xe của bạn, nên nó không chạy được và nước sau bạn ăn nó. Nếu Tướng tránh sang bên thay vì chặn, bạn vẫn thắng quân.',
  },
  'i02-c11.tempt': {
    en: '-C=5 does not stop it: your opponent answers H4+5 and wins material.',
    vi: 'Ps-5 không chặn được: đối phương đáp M4.5 và thắng quân.',
  },
  'i02-c11.tempt.row': {
    en: 'This does not stop the threat: your opponent has a reply that wins material or gives mate.',
    vi: 'Nước này không chặn được đòn đe dọa: đối phương có nước đáp thắng quân hoặc chiếu bí.',
  },
  'i02-c16.tempt': {
    en: 'R1=4 does not stop it: your opponent answers R2=3 and wins material.',
    vi: 'X1-4 không chặn được: đối phương đáp X2-3 và thắng quân.',
  },
  'i02-c16.tempt.row': {
    en: 'This does not stop the threat: your opponent has a reply that wins material or gives mate.',
    vi: 'Nước này không chặn được đòn đe dọa: đối phương có nước đáp thắng quân hoặc chiếu bí.',
  },
  'i02-p01.tempt': {
    en: 'C3=8 does not work: your opponent answers H1+2 and you lose material.',
    vi: 'P3-8 không hiệu quả: đối phương đáp M1.2 và bạn mất quân.',
  },
  'i02-p01.x': {
    en: 'C3+2 gives check: the Cannon attacks the General over the Advisor. Your opponent can only move the Advisor away, and then the General itself is the screen for the Cannon, or move the General, and then the Advisor is the screen. Either way the Cannon takes the Horse behind it, and every defence supplies the screen.',
    vi: 'P3.2 chiếu: Pháo tấn công Tướng qua quân Sĩ. Đối phương chỉ có thể dời Sĩ đi, và khi đó chính Tướng là ngòi cho Pháo, hoặc dời Tướng đi, và khi đó Sĩ là ngòi. Dù đỡ thế nào Pháo cũng ăn được quân Mã phía sau, vì mọi cách đỡ đều tạo ngòi cho Pháo.',
  },
  'i02.c.def': {
    en: 'Your opponent threatens to win material with a fork. Which move stops it without losing material?',
    vi: 'Đối phương đang định thắng quân bằng một đòn bắt đôi. Nước nào chặn được nó mà không mất quân?',
  },
  'i02.c.fork': {
    en: 'Which of these moves wins material whatever your opponent replies?',
    vi: 'Nước nào trong các nước này thắng được quân dù đối phương đáp thế nào?',
  },
  'i02.desc': {
    en: 'Win material by attacking two things at once, recognise pinned pieces, and defend against both.',
    vi: 'Thắng quân bằng cách tấn công hai mục tiêu cùng lúc, nhận ra quân bị ghim, và biết phòng thủ trước cả hai.',
  },
  'i02.fb.def.error': {
    en: 'Before you move, ask what your opponent threatens to play next, and find a move that stops it without giving up material.',
    vi: 'Trước khi đi, hãy hỏi đối phương định đi nước nào tiếp theo, và tìm nước chặn được nó mà không bỏ quân.',
  },
  'i02.fb.def.key': { en: 'Your opponent’s best reply wins nothing.', vi: 'Nước đáp tốt nhất của đối phương không thắng được gì.' },
  'i02.fb.def.purpose': {
    en: 'Your move stops the threat: after it, your opponent has no move that wins material.',
    vi: 'Nước của bạn chặn được đòn đe dọa: sau nó, đối phương không còn nước nào thắng được quân.',
  },
  'i02.fb.fork.error': {
    en: 'Look for a move after which one piece attacks two things at once, and check that your opponent cannot simply capture that piece.',
    vi: 'Hãy tìm nước đi để một quân tấn công hai mục tiêu cùng lúc, và kiểm tra đối phương không ăn ngay được quân đó.',
  },
  'i02.fb.fork.key': {
    en: 'Whatever your opponent plays, you win material with your next move.',
    vi: 'Dù đối phương đi thế nào, nước sau bạn cũng thắng được quân.',
  },
  'i02.fb.fork.purpose': {
    en: 'One piece of yours attacks two things at once, so your opponent can save only one of them.',
    vi: 'Một quân của bạn tấn công hai mục tiêu cùng lúc, nên đối phương chỉ cứu được một.',
  },
  'i02.fb.pin.error': {
    en: 'Look for a check after which the piece that blocks it is pinned, and make sure your checking piece cannot be captured first.',
    vi: 'Hãy tìm một nước chiếu mà sau đó quân chặn bị ghim, và chắc chắn quân đang chiếu không bị ăn trước.',
  },
  'i02.fb.pin.key': {
    en: 'Whatever your opponent plays, you win material with your next move.',
    vi: 'Dù đối phương đi thế nào, nước sau bạn cũng thắng được quân.',
  },
  'i02.fb.pin.purpose': {
    en: 'Your check leaves two answers: block it, and the blocking piece is pinned (it cannot step off its line), so you take it; or step the General aside, and you still win material.',
    vi: 'Nước chiếu của bạn chỉ để lại hai cách đỡ: chặn, thì quân chặn bị ghim (không rời được đường của nó) nên bạn ăn nó; hoặc Tướng tránh sang bên, thì bạn vẫn thắng quân.',
  },
  'i02.h.def': {
    en: 'Ask what your opponent threatens to play next. Look for a move that takes the attacking piece, blocks it, guards the fork point, or moves one of the two targets, so that the threat no longer wins material.',
    vi: 'Hãy hỏi đối phương định đi nước nào tiếp theo. Tìm nước ăn quân tấn công, chặn nó, bảo vệ điểm bắt đôi, hoặc dời một trong hai mục tiêu, để mối đe dọa không còn thắng được quân.',
  },
  'i02.h.fork': {
    en: 'A fork attacks two things at once: a check and a piece, or two pieces. Look for a move after which one piece does that, and make sure it cannot simply be captured.',
    vi: 'Bắt đôi là tấn công hai mục tiêu cùng lúc: một nước chiếu và một quân, hoặc hai quân. Hãy tìm nước đi để một quân làm được điều đó, và chắc chắn nó không bị ăn ngay.',
  },
  'i02.h.pin': {
    en: 'Give a check. If your opponent blocks it, the piece that blocks in front of its own General cannot leave that line. Pick the check whose blocker you can then take, and make sure that stepping the General aside does not save the material either.',
    vi: 'Hãy chiếu. Nếu đối phương chặn, quân chặn trước Tướng của mình thì không rời được đường đó. Hãy chọn nước chiếu mà sau đó bạn ăn được quân chặn, và chắc chắn rằng Tướng tránh sang bên cũng không cứu được quân.',
  },
  'i02.h.unpin': {
    en: 'A pinned piece cannot step off its line. Look for a move that guards it, blocks the line, attacks the pinning piece, moves your General off the line, or gives a check that your opponent must answer.',
    vi: 'Quân bị ghim không rời được đường của nó. Hãy tìm nước bảo vệ nó, chặn đường, tấn công quân đang ghim, dời Tướng khỏi đường đó, hoặc chiếu để đối phương buộc phải đỡ.',
  },
  'i02.n.def.black': { en: 'Black to move. Find a move without losing material.', vi: 'Đen đi. Hãy tìm một nước đi mà không mất quân.' },
  'i02.n.def.red': { en: 'Red to move. Find a move without losing material.', vi: 'Đỏ đi. Hãy tìm một nước đi mà không mất quân.' },
  'i02.n.defc.black': {
    en: 'Black to move. Which of these moves does not lose material?',
    vi: 'Đen đi. Nước nào trong các nước này không làm mất quân?',
  },
  'i02.n.defc.red': {
    en: 'Red to move. Which of these moves does not lose material?',
    vi: 'Đỏ đi. Nước nào trong các nước này không làm mất quân?',
  },
  'i02.n.mat.black': { en: 'Black to move. Win material within two moves.', vi: 'Đen đi. Hãy thắng quân trong hai nước.' },
  'i02.n.mat.red': { en: 'Red to move. Win material within two moves.', vi: 'Đỏ đi. Hãy thắng quân trong hai nước.' },
  'i02.n.ss.black': {
    en: 'Black to move. Tap every point the selected piece can legally move to.',
    vi: 'Đen đi. Chạm vào mọi điểm quân được chọn có thể đi hợp lệ.',
  },
  'i02.n.ss.red': {
    en: 'Red to move. Tap every point the selected piece can legally move to.',
    vi: 'Đỏ đi. Chạm vào mọi điểm quân được chọn có thể đi hợp lệ.',
  },
  'i02.o.def.miss': {
    en: 'This does not stop the threat: your opponent has a reply that wins material or gives mate.',
    vi: 'Nước này không chặn được đòn đe dọa: đối phương có nước đáp thắng quân hoặc chiếu bí.',
  },
  'i02.o.def.right': {
    en: 'Right: after this move your opponent has no move that wins material.',
    vi: 'Đúng: sau nước này đối phương không còn nước nào thắng được quân.',
  },
  'i02.o.fork.fake': {
    en: 'This also attacks two things, but your opponent simply captures the attacking piece, and you lose material.',
    vi: 'Nước này cũng tấn công hai mục tiêu, nhưng đối phương chỉ cần ăn quân đang tấn công, và bạn mất quân.',
  },
  'i02.o.fork.right': {
    en: 'Right: this piece attacks two things at once, and your opponent cannot capture it.',
    vi: 'Đúng: quân này tấn công hai mục tiêu cùng lúc, và đối phương không ăn được nó.',
  },
  'i02.p.def': {
    en: 'Your opponent threatens to win material with a fork. Find the move that stops it without losing material.',
    vi: 'Đối phương đang định thắng quân bằng một đòn bắt đôi. Hãy tìm nước chặn được nó mà không mất quân.',
  },
  'i02.p.def0': { en: 'Your move. Find the best move without losing material.', vi: 'Đến lượt bạn. Hãy tìm nước đi tốt nhất mà không mất quân.' },
  'i02.p.fork': {
    en: 'Win material in two moves. Look for one move that attacks two things at once.',
    vi: 'Thắng quân sau hai nước. Hãy tìm một nước đi khiến một quân tấn công hai mục tiêu cùng lúc.',
  },
  'i02.p.pin': {
    en: 'Win material in two moves. Look for a check after which the piece that blocks it is pinned.',
    vi: 'Thắng quân sau hai nước. Hãy tìm một nước chiếu mà sau đó quân chặn nước chiếu bị ghim.',
  },
  'i02.p.unpin': {
    en: 'One of your pieces is pinned, and your opponent threatens to win it. Find the move that deals with the threat without losing material.',
    vi: 'Một quân của bạn bị ghim, và đối phương đang định ăn nó. Hãy tìm nước xử lý được mối đe dọa mà không mất quân.',
  },
  'i02.r.fails': {
    en: 'This does not stop the threat: your opponent has a reply that wins material or gives mate.',
    vi: 'Nước này không chặn được đòn đe dọa: đối phương có nước đáp thắng quân hoặc chiếu bí.',
  },
  'i02.r.later': {
    en: 'Nothing is lost at once, but after the best replies you are down material.',
    vi: 'Chưa mất gì ngay, nhưng sau các nước đáp hay nhất, bạn bị thiệt quân.',
  },
  'i02.r.stops': {
    en: 'Good: after this move, your opponent has no move that wins material.',
    vi: 'Tốt: sau nước này, đối phương không còn nước nào thắng được quân.',
  },
  'i02.ss.pin.g2': {
    en: 'The selected piece is pinned to its General. Tap every point it can legally move to.',
    vi: 'Quân được chọn đang bị ghim vào Tướng. Chạm vào mọi điểm nó có thể đi hợp lệ.',
  },
  'i02.title': { en: 'Forks and pins', vi: 'Bắt đôi và ghim quân' },
  'i02l1-01.text': {
    en: 'A fork attacks two things at once, and your opponent can answer only one of them. The strongest fork is a check that also attacks a piece. Here your Horse jumps H5+3: it gives check to the General and attacks the Cannon in the same move. Your opponent has to answer the check, so you take the Cannon next move. Every piece can fork: Horse, Chariot, Cannon and Soldier.',
    vi: 'Bắt đôi là tấn công hai mục tiêu cùng lúc, và đối phương chỉ đỡ được một. Đòn mạnh nhất là nước chiếu đồng thời đe dọa một quân. Ở đây Mã của bạn nhảy M5.3: vừa chiếu Tướng vừa tấn công quân Pháo. Đối phương phải đỡ nước chiếu, nên nước sau bạn ăn quân Pháo. Quân nào cũng bắt đôi được: Mã, Xe, Pháo và Tốt.',
  },
  'i02l1-02.x': {
    en: 'H6+7 gives check and attacks the Cannon at the same time. Your opponent has to deal with the check, so you take the Cannon next move.',
    vi: 'M6.7 vừa chiếu vừa tấn công quân Pháo. Đối phương phải lo đỡ nước chiếu, nên nước sau bạn ăn quân Pháo.',
  },
  'i02l1-03.x': {
    en: 'R5-1 gives check along the rank, and the Black Chariot stands on the same rank behind the General. The General has to step off the rank, and then your Chariot takes the Chariot that stood behind it.',
    vi: 'X5/1 chiếu dọc hàng ngang, và Xe Đen đứng cùng hàng phía sau Tướng. Tướng buộc phải bước ra khỏi hàng, rồi Xe của bạn ăn quân Xe đứng sau nó.',
  },
  'i02l1-04.x': {
    en: 'P8=7 attacks both Horses at once. Your opponent can save only one of them, so you win the other.',
    vi: 'B8-7 cùng lúc tấn công cả hai quân Mã. Đối phương chỉ cứu được một quân, nên bạn ăn quân còn lại.',
  },
  'i02l1-05.tempt': {
    en: 'C7=4 does not work: your opponent answers K6-1 and you lose material.',
    vi: 'P7-4 không hiệu quả: đối phương đáp Tg6/1 và bạn mất quân.',
  },
  'i02l1-05.x': {
    en: 'C7-1 gives check: the Cannon attacks the General over the Elephant. Your opponent can only move the Elephant away, and then the General itself is the screen for the Cannon, or move the General, and then the Elephant is the screen. Either way the Cannon takes the Chariot behind it, and every defence supplies the screen.',
    vi: 'P7/1 chiếu: Pháo tấn công Tướng qua quân Tượng. Đối phương chỉ có thể dời Tượng đi, và khi đó chính Tướng là ngòi cho Pháo, hoặc dời Tướng đi, và khi đó Tượng là ngòi. Dù đỡ thế nào Pháo cũng ăn được quân Xe phía sau, vì mọi cách đỡ đều tạo ngòi cho Pháo.',
  },
  'i02l1-06.tempt': {
    en: 'H5+6 does not work: your opponent answers R5=6 and you get checkmated.',
    vi: 'M5.6 không hiệu quả: đối phương đáp X5-6 và bạn bị chiếu bí.',
  },
  'i02l1-06.x': {
    en: 'H5+7 gives check and attacks the Chariot at the same time. Your opponent has to deal with the check, so you take the Chariot next move.',
    vi: 'M5.7 vừa chiếu vừa tấn công quân Xe. Đối phương phải lo đỡ nước chiếu, nên nước sau bạn ăn quân Xe.',
  },
  'i02l1-07.tempt': {
    en: 'H5-6 does not work: your opponent answers R5=4 and you lose material.',
    vi: 'M5/6 không hiệu quả: đối phương đáp X5-4 và bạn mất quân.',
  },
  'i02l1-07.x': {
    en: 'H5+3 gives check and attacks the Chariot at the same time. Your opponent has to deal with the check, so you take the Chariot next move.',
    vi: 'M5.3 vừa chiếu vừa tấn công quân Xe. Đối phương phải lo đỡ nước chiếu, nên nước sau bạn ăn quân Xe.',
  },
  'i02l1-08.tempt': {
    en: 'R1+5 does not work: your opponent answers E7+9 and you lose material.',
    vi: 'X1.5 không hiệu quả: đối phương đáp T7.9 và bạn mất quân.',
  },
  'i02l1-08.x': {
    en: 'R1+2 attacks the Cannon and the Horse at once. Your opponent can save only one of them, so you win the other.',
    vi: 'X1.2 cùng lúc tấn công quân Pháo và quân Mã. Đối phương chỉ cứu được một quân, nên bạn ăn quân còn lại.',
  },
  'i02l1.title': { en: 'Forks', vi: 'Bắt đôi' },
  'i02l2-01.text': {
    en: 'A pinned piece is one that cannot leave a line because its own General stands behind it. Your Chariot on file 6 is the only piece between your General and the enemy Chariot: if it stepped off the file, that Chariot would attack your General, so those moves are illegal. A pinned piece can still move along the line, and it may capture the piece that pins it: the marked points are the 7 points this Chariot has. A piece standing alone between the two Generals is pinned in the same way.',
    vi: 'Quân bị ghim là quân không rời được một đường vì Tướng của nó đứng phía sau. Xe ở cột 6 của bạn là quân duy nhất giữa Tướng của bạn và Xe đối phương: nếu nó rời khỏi cột, Xe kia sẽ chiếu Tướng của bạn, nên những nước đó không hợp lệ. Quân bị ghim vẫn đi được dọc theo đường đó và có thể ăn quân đang ghim nó: các điểm được đánh dấu là 7 điểm Xe này đi được. Một quân đứng một mình giữa hai Tướng cũng bị ghim như vậy.',
  },
  'i02l2-02.text': {
    en: 'A Cannon pins in a different way. Two of your pieces stand between your General and the enemy Cannon: this Chariot on file 5 and a second Chariot. If either one left the file, the other would become the only screen, and the Cannon would attack your General. So both are pinned: the marked Chariot has only the 3 points along the file. With just one piece in between, the Cannon would already be giving check.',
    vi: 'Pháo ghim theo cách khác. Hai quân của bạn đứng giữa Tướng của bạn và Pháo đối phương: quân Xe này ở cột 5 và một quân Xe thứ hai. Nếu một trong hai rời khỏi cột, quân kia sẽ thành ngòi duy nhất và Pháo sẽ chiếu Tướng của bạn. Vì vậy cả hai đều bị ghim: quân Xe được đánh dấu chỉ có 3 điểm đi dọc theo cột. Nếu chỉ có một quân ở giữa, Pháo đã đang chiếu rồi.',
  },
  'i02l2-03.x': {
    en: 'Your Chariot is the only piece between your General and the enemy Chariot. If it stepped off the file, your General would be attacked. So it can only move along the file: 5 points, including the capture of the piece that pins it.',
    vi: 'Xe của bạn là quân duy nhất giữa Tướng của bạn và quân Xe của đối phương. Nếu nó rời khỏi cột, Tướng của bạn sẽ bị chiếu. Vì vậy nó chỉ đi được dọc theo cột: 5 điểm, kể cả ăn quân đang ghim nó.',
  },
  'i02l2-04.x': {
    en: 'Your Cannon is the only piece between the two Generals. If it stepped off the file, the Generals would face each other. So it can only move along the file: 3 points.',
    vi: 'Quân Pháo của bạn là quân duy nhất giữa hai Tướng. Nếu nó rời khỏi cột, hai Tướng sẽ đối mặt nhau. Vì vậy nó chỉ đi được dọc theo cột: 3 điểm.',
  },
  'i02l2-05.a.f': {
    en: 'Right: with two pieces in between, each one holds the line. If one leaves, the other becomes the screen and your General is attacked.',
    vi: 'Đúng: có hai quân ở giữa, mỗi quân giữ đường đó. Nếu một quân rời đi, quân kia thành ngòi và Tướng của bạn bị chiếu.',
  },
  'i02l2-05.a.t': {
    en: 'Both pieces are pinned: if either left the file, the other would be the only screen and the Cannon would attack your General.',
    vi: 'Cả hai quân đều bị ghim: nếu một quân rời khỏi cột, quân kia sẽ là ngòi duy nhất và Pháo sẽ chiếu Tướng của bạn.',
  },
  'i02l2-05.b.f': {
    en: 'No: a Cannon pins when two pieces stand between it and the General. Moving one of them off the file would leave the other as the screen, and that move would be illegal.',
    vi: 'Không: Pháo ghim được khi có hai quân đứng giữa nó và Tướng. Dời một quân khỏi cột sẽ để quân kia làm ngòi, và nước đó không hợp lệ.',
  },
  'i02l2-05.b.t': { en: 'Neither is pinned: a Cannon cannot pin anything.', vi: 'Không quân nào bị ghim: Pháo không ghim được quân nào.' },
  'i02l2-05.c.f': {
    en: 'No: the Cannon attacks nothing now, but only because two pieces stand in the way. If one moved off the file, the other would be the screen, so that move is illegal.',
    vi: 'Không: bây giờ Pháo không tấn công gì, nhưng chỉ vì có hai quân chắn đường. Nếu một quân rời khỏi cột, quân kia sẽ làm ngòi, nên nước đó không hợp lệ.',
  },
  'i02l2-05.c.t': {
    en: 'Neither is pinned: with two pieces in front of it, the Cannon attacks nothing, so either piece may go anywhere.',
    vi: 'Không quân nào bị ghim: có hai quân chắn trước, Pháo không tấn công gì, nên quân nào cũng đi được tới bất cứ đâu.',
  },
  'i02l2-05.prompt': {
    en: 'Your Chariot on file 4 and your Soldier stand on the same file, between your General and an enemy Cannon. Which statement is true?',
    vi: 'Xe của bạn ở cột 4 và quân Tốt của bạn đứng cùng cột, giữa Tướng của bạn và một Pháo đối phương. Câu nào đúng?',
  },
  'i02l2-06.a.f': {
    en: 'Right: a pinned piece only has to stay on the line, so it may move along it and capture the pinner.',
    vi: 'Đúng: quân bị ghim chỉ cần ở lại trên đường đó, nên nó đi dọc theo đường và ăn được quân đang ghim.',
  },
  'i02l2-06.a.t': {
    en: 'It can move along the file, and it can capture the Chariot that pins it.',
    vi: 'Nó đi được dọc theo cột, và có thể ăn quân Xe đang ghim nó.',
  },
  'i02l2-06.b.f': {
    en: 'No: a pinned piece can capture, as long as the capture keeps it on the line. Here it can take the Chariot that pins it.',
    vi: 'Không: quân bị ghim vẫn ăn được quân, miễn là nước ăn giữ nó trên đường đó. Ở đây nó ăn được quân Xe đang ghim.',
  },
  'i02l2-06.b.t': {
    en: 'It can move along the file, but it cannot capture anything.',
    vi: 'Nó đi được dọc theo cột, nhưng không ăn được quân nào.',
  },
  'i02l2-06.c.f': {
    en: 'No: it has legal moves along the file. Only the moves that leave the file are illegal.',
    vi: 'Không: nó có các nước đi hợp lệ dọc theo cột. Chỉ những nước rời khỏi cột mới không hợp lệ.',
  },
  'i02l2-06.c.t': { en: 'It cannot move at all.', vi: 'Nó hoàn toàn không đi được.' },
  'i02l2-06.prompt': {
    en: 'Your Chariot on file 6 is pinned to your General by an enemy Chariot. Which statement is true?',
    vi: 'Quân Xe ở cột 6 của bạn bị Xe đối phương ghim vào Tướng. Câu nào đúng?',
  },
  'i02l2-07.tempt': {
    en: 'R9+2 does not work: your opponent answers R6=4 and you get checkmated.',
    vi: 'X9.2 không hiệu quả: đối phương đáp X6-4 và bạn bị chiếu bí.',
  },
  'i02l2-07.x': {
    en: 'R9=5 gives check. If your opponent blocks it, the blocking piece is pinned: if it left its line, its General would be attacked by your Chariot, so it cannot run away and you take it next move. If the General steps aside instead, you still win material.',
    vi: 'X9-5 chiếu. Nếu đối phương chặn, quân chặn bị ghim: nếu nó rời đường của mình, Tướng của nó sẽ bị chiếu bởi Xe của bạn, nên nó không chạy được và nước sau bạn ăn nó. Nếu Tướng tránh sang bên thay vì chặn, bạn vẫn thắng quân.',
  },
  'i02l2-08.tempt': {
    en: 'R7=5 does not work: your opponent answers A4-5 and you win nothing.',
    vi: 'X7-5 không hiệu quả: đối phương đáp S4/5 và bạn không thắng được gì.',
  },
  'i02l2-08.x': {
    en: 'R7=4 gives check. If your opponent blocks it, the blocking piece is pinned: if it left its line, its General would be attacked by your Chariot, so it cannot run away and you take it next move. If the General steps aside instead, you still win material.',
    vi: 'X7-4 chiếu. Nếu đối phương chặn, quân chặn bị ghim: nếu nó rời đường của mình, Tướng của nó sẽ bị chiếu bởi Xe của bạn, nên nó không chạy được và nước sau bạn ăn nó. Nếu Tướng tránh sang bên thay vì chặn, bạn vẫn thắng quân.',
  },
  'i02l2.title': { en: 'Pins', vi: 'Ghim quân' },
  'i02l3-01.text': {
    en: 'Not every fork wins, and you can often stop one before it happens. Here your opponent threatens R3+2 with the Chariot: it would attack two things of yours at once. Ask what your opponent can play next, then look for a move that takes the forking piece, makes the fork point unsafe for it, or moves one of the two targets so that nothing is left to win. A fork also fails when the forking piece can be captured at once, so check that before you fear it, or before you try it yourself. A pin works the same way against you: a pinned piece that is attacked cannot step off its line, so guard it, block the attack, attack the pinning piece, move your General off the line to free it, or give a check that your opponent must answer.',
    vi: 'Không phải đòn bắt đôi nào cũng thắng, và bạn thường chặn được nó trước khi nó xảy ra. Ở đây đối phương định đi X3.2 bằng quân Xe: nó sẽ cùng lúc tấn công hai mục tiêu của bạn. Hãy hỏi đối phương có thể đi nước nào tiếp theo, rồi tìm nước ăn quân định bắt đôi, khiến điểm bắt đôi không an toàn với nó, hoặc dời một trong hai mục tiêu để không còn gì để ăn. Đòn bắt đôi cũng thất bại khi quân bắt đôi bị ăn ngay, nên hãy kiểm tra điều đó trước khi sợ nó, hoặc trước khi tự dùng nó. Ghim quân cũng đe dọa bạn theo cách đó: quân bị ghim đang bị tấn công thì không rời khỏi đường của nó được, nên hãy bảo vệ nó, chặn đường tấn công, tấn công quân đang ghim, dời Tướng khỏi đường đó để giải phóng nó, hoặc chiếu để đối phương buộc phải đỡ.',
  },
  'i02l3-04.tempt': {
    en: 'H2-3 does not stop it: your opponent answers R8-1 and wins material.',
    vi: 'M2/3 không chặn được: đối phương đáp X8/1 và thắng quân.',
  },
  'i02l3-04.tempt.row': {
    en: 'This does not stop the threat: your opponent has a reply that wins material or gives mate.',
    vi: 'Nước này không chặn được đòn đe dọa: đối phương có nước đáp thắng quân hoặc chiếu bí.',
  },
  'i02l3-05.tempt': {
    en: 'H1-3 does not stop it: your opponent answers -P+1 and wins material.',
    vi: 'M1/3 không chặn được: đối phương đáp Bs.1 và thắng quân.',
  },
  'i02l3-05.tempt.row': {
    en: 'This does not stop the threat: your opponent has a reply that wins material or gives mate.',
    vi: 'Nước này không chặn được đòn đe dọa: đối phương có nước đáp thắng quân hoặc chiếu bí.',
  },
  'i02l3-06.tempt': {
    en: 'K4=5 does not stop it: your opponent answers R9=5 and wins material.',
    vi: 'Tg4-5 không chặn được: đối phương đáp X9-5 và thắng quân.',
  },
  'i02l3-06.tempt.row': {
    en: 'This does not stop the threat: your opponent has a reply that wins material or gives mate.',
    vi: 'Nước này không chặn được đòn đe dọa: đối phương có nước đáp thắng quân hoặc chiếu bí.',
  },
  'i02l3-07.tempt': {
    en: 'R2=6 does not work: your opponent answers +C+3 and you win nothing.',
    vi: 'X2-6 không hiệu quả: đối phương đáp Pt.3 và bạn không thắng được gì.',
  },
  'i02l3-07.x': {
    en: 'R2=8 attacks three pieces at once: the Horse and both Cannons. Your opponent can save only one of them, so you win another.',
    vi: 'X2-8 cùng lúc tấn công ba quân: quân Mã và cả hai quân Pháo. Đối phương chỉ cứu được một quân, nên bạn ăn một quân khác.',
  },
  'i02l3-08.tempt': {
    en: 'K6=5 steps off the line, but the Cannon is still attacked and nothing guards it: your opponent answers R9-1 with check and wins material.',
    vi: 'Tg6-5 rời khỏi đường, nhưng quân Pháo vẫn bị tấn công mà không có quân nào bảo vệ: đối phương đáp X9/1 chiếu và thắng quân.',
  },
  'i02l3-08.tempt.row': {
    en: 'This does not stop the threat: your opponent has a reply that wins material or gives mate.',
    vi: 'Nước này không chặn được đòn đe dọa: đối phương có nước đáp thắng quân hoặc chiếu bí.',
  },
  'i02l3.title': { en: 'Defending forks and pins', vi: 'Phòng thủ trước bắt đôi và ghim quân' },
  // ---------- end i02 ----------
  // ---------- i03 Discovered attacks and double check ----------
  'i03-c01.tempt': {
    en: 'After H6+5, your opponent replies K4=5 and you lose material.',
    vi: 'Sau M6.5, đối phương đáp Tg4-5 và bạn mất quân.',
  },
  'i03-c01.x': {
    en: 'H6-4 moves your Horse aside so your Chariot gives check. The only reply is K4=5. Your Chariot advances to the point the General just left for mate.',
    vi: 'M6/4 đưa Mã ra khỏi đường Xe để Xe chiếu. Đối phương chỉ có thể đáp Tg4-5. Xe tiến đến điểm Tướng vừa rời để chiếu bí.',
  },
  'i03-c02.tempt': {
    en: 'After H7-8, your opponent replies R2+2 and you lose material.',
    vi: 'Sau M7/8, đối phương đáp X2.2 và bạn mất quân.',
  },
  'i03-c02.x': {
    en: 'H7+5 gives check with your Horse and makes it the screen for your Cannon to attack the enemy Horse. Every reply loses material. If the General steps forward, your Cannon takes the enemy Horse.',
    vi: 'M7.5 đưa Mã lên chiếu và làm ngòi cho Pháo tấn công Mã đối phương. Đối phương đỡ cách nào cũng mất quân. Nếu Tướng tiến lên, Pháo của bạn ăn Mã đối phương.',
  },
  'i03-c03.tempt': {
    en: 'After A5+4, your opponent replies R2=4. The Chariot takes your Horse. You lose material.',
    vi: 'Sau S5.4, đối phương đáp X2-4. Xe đối phương ăn Mã của bạn. Bạn mất quân.',
  },
  'i03-c03.x': {
    en: 'H6-4 gives check with your Horse and opens the file for your Chariot. If one opposing Chariot blocks your Horse’s leg with R2=6, R6+6 takes the other Chariot.',
    vi: 'M6/4 vừa chiếu bằng Mã vừa mở đường cho Xe. Nếu một Xe đối phương chặn chân Mã bằng X2-6, X6.6 ăn Xe còn lại.',
  },
  'i03-c06.x': {
    en: 'Your General must escape both the Horse and the rear Cannon. The Chariot covers the point behind your General and one point to the side. Only two points are safe, including the one where your General takes the front Cannon.',
    vi: 'Tướng phải thoát cả hai nước chiếu của Mã và Pháo sau. Xe đối phương khống chế điểm ngay sau Tướng và một điểm bên cạnh. Chỉ có hai điểm an toàn, trong đó có điểm Tướng ăn Pháo trước.',
  },
  'i03-c07.0': {
    en: 'Take the Horse with the Chariot: R2=3',
    vi: 'Dùng Xe ăn Mã: X2-3',
  },
  'i03-c07.1': {
    en: 'Block the Cannon with the Horse: H3+5',
    vi: 'Dùng Mã chặn Pháo: M3.5',
  },
  'i03-c08.x': {
    en: 'Your General must escape both the Horse and the rear Cannon. A step back leaves the General in check from that Cannon, and a step outward leaves the palace. The two safe moves are to take the front Cannon or step toward the center.',
    vi: 'Tướng phải thoát cả hai nước chiếu của Mã và Pháo sau. Lùi một bước thì Tướng vẫn bị Pháo chiếu, còn đi ngang ra ngoài thì Tướng ra khỏi cung. Tướng chỉ có hai điểm an toàn, một điểm để ăn Pháo trước và một điểm ở giữa cung.',
  },
  'i03-c09.tempt': {
    en: 'After K5=6, your opponent replies +C=2 and you lose material.',
    vi: 'Sau Tg5-6, đối phương đáp Pt-2 và bạn mất quân.',
  },
  'i03-c10.tempt': {
    en: 'After H4+5, your opponent replies K6=5 and you lose material.',
    vi: 'Sau M4.5, đối phương đáp Tg6-5 và bạn mất quân.',
  },
  'i03-c10.x': {
    en: 'H4+2 gives check with your Horse and leaves just your Soldier as a screen for your Cannon to give check too. The only reply is K6=5. The same Horse jumps to the back rank for mate.',
    vi: 'M4.2 đưa Mã lên chiếu và chỉ để lại Tốt làm ngòi cho Pháo cùng chiếu. Đối phương chỉ có thể đáp Tg6-5. Chính quân Mã đó nhảy đến hàng cuối của đối phương để chiếu bí.',
  },
  'i03-c11.tempt': {
    en: 'After E3-1, your opponent replies H5+4. The Horse opens the central file for the Chariot to give check. You lose material.',
    vi: 'Sau T3/1, đối phương đáp M5.4. Mã mở cột giữa cho Xe chiếu. Bạn mất quân.',
  },
  'i03-c12.tempt': {
    en: 'After P3=4, your opponent replies R8=6. The Chariot takes your Cannon and leaves your other Cannon as a screen against your Chariot. You lose material.',
    vi: 'Sau B3-4, đối phương đáp X8-6. Xe ăn một Pháo của bạn. Pháo còn lại của bạn làm ngòi cho Pháo đối phương tấn công Xe của bạn. Bạn mất quân.',
  },
  'i03-c13.tempt': {
    en: 'After H1+2, your opponent replies +H+7. One Horse moves away, leaving the other as a screen for the Cannon to give check. You lose material.',
    vi: 'Sau M1.2, đối phương đáp Mt.7. Một Mã rời đi, để Mã còn lại làm ngòi cho Pháo chiếu. Bạn mất quân.',
  },
  'i03-c14.ok': {
    en: 'H7+8 moves your Horse off the opposing Cannon’s file. Even if the opposing Horse moves into place as a screen, the Cannon can’t attack your Horse.',
    vi: 'M7.8 đưa Mã của bạn ra khỏi cột có Pháo đối phương. Dù Mã đối phương nhảy vào làm ngòi, Pháo vẫn không thể tấn công Mã của bạn.',
  },
  'i03-c15.ok': {
    en: 'R6=8 puts your Chariot between the two Cannons. If the opposing Horse moves in as a screen, there will be two screens. Then the opposing Cannon cannot take yours.',
    vi: 'X6-8 đưa Xe của bạn vào giữa hai Pháo. Nếu Mã đối phương vào làm ngòi thì sẽ có hai ngòi. Khi đó, Pháo đối phương không thể ăn Pháo của bạn.',
  },
  'i03-c16.ok': {
    en: 'C8=6 puts your Cannon between the opposing Chariot and your Horse. Even when the opposing Horse moves away, your Cannon still blocks the Chariot.',
    vi: 'P8-6 đưa Pháo vào giữa Xe đối phương và Mã của bạn. Dù Mã đối phương rời đi, Pháo của bạn vẫn chặn Xe.',
  },
  'i03-p01.tempt': {
    en: 'After H6-7, your opponent replies R1+3 and you win nothing.',
    vi: 'Sau M6/7, đối phương đáp X1.3 và bạn không thắng được gì.',
  },
  'i03-p01.x': {
    en: 'H6-5 makes your Horse the screen for your Cannon to give check. Your opponent must play E7-5 to put a second piece between the Cannon and the General. Your Chariot on the left advances to the General’s rank for mate.',
    vi: 'M6/5 đưa Mã vào làm ngòi cho Pháo chiếu. Đối phương buộc phải đi T7/5 để có thêm một quân giữa Pháo và Tướng. Xe bên trái của bạn tiến lên ngang hàng với Tướng đối phương để chiếu bí.',
  },
  'i03-p02.tempt': {
    en: 'After P6=7, your opponent replies R3=4 and you lose material.',
    vi: 'Sau B6-7, đối phương đáp X3-4 và bạn mất quân.',
  },
  'i03-p02.x': {
    en: 'P6+1 makes your Soldier the screen for your Cannon to give check. The General must move with K6-1 or K6+1. Either way, your Chariot advances to the General’s new rank for mate.',
    vi: 'B6.1 đưa Tốt lên làm ngòi cho Pháo chiếu. Tướng buộc phải đi Tg6/1 hoặc Tg6.1. Dù Tướng đi nước nào, Xe của bạn cũng tiến lên ngang hàng với Tướng để chiếu bí.',
  },
  'i03-p03.tempt': {
    en: 'After H6+5, your opponent replies K6=5 and you win nothing.',
    vi: 'Sau M6.5, đối phương đáp Tg6-5 và bạn không thắng được gì.',
  },
  'i03-p03.x': {
    en: 'H6-4 makes your Horse the screen for your Cannon to give check. The only reply is K6=5. Your other Horse jumps out of the corner to give mate.',
    vi: 'M6/4 đưa Mã vào làm ngòi cho Pháo chiếu. Đối phương chỉ có thể đáp Tg6-5. Mã còn lại của bạn nhảy ra khỏi góc bàn cờ để chiếu bí.',
  },
  'i03.c.battery': {
    en: 'Your opponent threatens a discovered attack. Which move stops it without losing material?',
    vi: 'Đối phương dọa dùng đòn mở. Nước nào ngăn được đòn mở mà không mất quân?',
  },
  'i03.c.disc': {
    en: 'Which move wins material in two moves against any reply?',
    vi: 'Nước nào giúp bạn thắng quân trong hai nước dù đối phương đáp thế nào?',
  },
  'i03.desc': {
    en: 'Move one piece to open an attack by another, give and answer a double check, and defuse the danger before it comes.',
    vi: 'Đi một quân để mở đường tấn công cho quân khác, biết chiếu kép và đỡ chiếu kép, và hóa giải mối nguy trước khi nó đến.',
  },
  'i03.fb.answer.error': {
    en: 'Which moves stop both checks? After each one, look for a capture or another check by your opponent.',
    vi: 'Những nước nào đỡ được cả hai nước chiếu? Sau mỗi nước, hãy xem đối phương có thể ăn quân nào hoặc chiếu tiếp ra sao.',
  },
  'i03.fb.answer.key': {
    en: 'If your General steps to either side, your opponent can win material or give mate.',
    vi: 'Dù Tướng đi ngang sang bên nào, đối phương cũng có thể thắng quân hoặc chiếu bí.',
  },
  'i03.fb.answer.purpose': {
    en: 'Your General takes the front Cannon and escapes the Horse’s check. The rear Cannon loses its screen, so both checks stop.',
    vi: 'Tướng của bạn ăn Pháo trước và thoát nước chiếu của Mã. Pháo sau mất ngòi nên cả hai nước chiếu đều được hóa giải.',
  },
  'i03.fb.battery.error': {
    en: 'Find the opposing Chariot. What would it attack if the piece in front moved away?',
    vi: 'Hãy tìm Xe đối phương. Nếu quân phía trước rời đi, Xe sẽ tấn công quân nào?',
  },
  'i03.fb.battery.key': {
    en: 'Even with the best reply, your opponent cannot win material.',
    vi: 'Dù đáp bằng nước tốt nhất, đối phương cũng không thắng được quân.',
  },
  'i03.fb.battery.purpose': {
    en: 'Your move stops the discovered attack, so your opponent cannot win material with it.',
    vi: 'Nước đi của bạn ngăn được đòn mở, nên đối phương không thể dùng nó để thắng quân.',
  },
  'i03.fb.cannonout.error': {
    en: 'Count the pieces between the opposing Cannon and its target. If one of the two moves away, the other becomes the screen.',
    vi: 'Hãy đếm số quân giữa Pháo đối phương và mục tiêu. Nếu một trong hai quân rời đi, quân còn lại sẽ làm ngòi.',
  },
  'i03.fb.disc.error': {
    en: 'Look at the lines of your Chariots and Cannons. Is one of your own pieces all that stands in the way, or all that is missing as a screen? Then check what that piece does from its new point.',
    vi: 'Hãy nhìn các đường của Xe và Pháo của bạn. Có phải chỉ một quân của chính bạn đang chắn đường, hoặc chỉ thiếu một quân làm ngòi? Rồi xem quân đó làm được gì từ điểm mới.',
  },
  'i03.fb.disc.key': {
    en: 'Whatever your opponent plays, you win material with your next move.',
    vi: 'Dù đối phương đi thế nào, nước sau bạn cũng thắng được quân.',
  },
  'i03.fb.disc.purpose': {
    en: 'Your move opens an attack by a piece that did not move, and there is a second threat as well. Your opponent cannot answer both.',
    vi: 'Nước của bạn mở đường tấn công cho một quân không di chuyển, và còn có một mối đe dọa thứ hai. Đối phương không đỡ được cả hai.',
  },
  'i03.fb.double.error': {
    en: 'Look for a move that gives check itself and also opens a check by a second piece.',
    vi: 'Hãy tìm một nước vừa tự nó chiếu, vừa mở đường cho quân thứ hai chiếu.',
  },
  'i03.fb.double.purpose': {
    en: 'Two pieces give check at once, so very few answers are left, and none of them saves the General.',
    vi: 'Hai quân cùng chiếu một lúc, nên còn rất ít cách đỡ, và không cách nào cứu được Tướng.',
  },
  'i03.fb.mate.key': {
    en: 'Every answer to the check is followed by checkmate.',
    vi: 'Đỡ cách nào thì nước sau cũng là chiếu bí.',
  },
  'i03.fb.mate.purpose': {
    en: 'The check comes from a piece that did not move. Your opponent must answer it, and your next move is checkmate.',
    vi: 'Nước chiếu đến từ một quân không di chuyển. Đối phương buộc phải đỡ, và nước sau của bạn là chiếu bí.',
  },
  'i03.fb.out.error': {
    en: 'Two of your pieces stand between your Cannon and the enemy General. That gives your Cannon one screen too many. Which of the two can move off the file and make a threat of its own?',
    vi: 'Có hai quân của bạn nằm giữa Pháo của bạn và Tướng đối phương. Như vậy Pháo thừa một ngòi. Quân nào trong hai quân đó có thể rời cột này và đồng thời tấn công một quân đối phương?',
  },
  'i03.h.battery': {
    en: 'Find the opposing Chariot or Cannon. Which piece can open its attack? You can move the target away, block the line or add a screen so a Cannon has two. You can also take the front piece, attack the front piece, or give check.',
    vi: 'Hãy tìm Xe hoặc Pháo đối phương. Quân nào có thể mở đường tấn công cho Xe hoặc Pháo đó? Bạn có thể đưa mục tiêu ra khỏi đường tấn công, chặn đường hoặc thêm một ngòi để Pháo có hai ngòi. Bạn cũng có thể ăn quân phía trước, tấn công quân phía trước, hoặc chiếu lại.',
  },
  'i03.h.disc': {
    en: 'Find your Chariot or Cannon that would attack something if one of your other pieces moved. Then pick the move of that piece that also makes a threat of its own.',
    vi: 'Hãy tìm quân Xe hoặc Pháo của bạn sẽ tấn công được một mục tiêu nếu một quân khác của bạn di chuyển. Rồi chọn nước đi của quân đó mà chính nó cũng tạo ra một mối đe dọa.',
  },
  'i03.h.double': {
    en: 'Find a move after which two of your pieces attack the General at once: the piece that moves, and a Cannon or Chariot whose attack it opens.',
    vi: 'Hãy tìm nước đi mà sau đó hai quân của bạn cùng tấn công Tướng: quân vừa đi, và một quân Pháo hoặc Xe được nó mở đường.',
  },
  'i03.h.mate': {
    en: 'Look along the line from your Chariot or Cannon to the General. Which piece could leave that line or step onto it to give check with the piece behind it?',
    vi: 'Nhìn đường từ Xe hoặc Pháo của bạn đến Tướng đối phương. Quân nào có thể rời đường hoặc bước vào đường để quân phía sau chiếu?',
  },
  'i03.n.answer.black': {
    en: 'Black to move. Which of these answers to the check is legal?',
    vi: 'Đen đi. Trong các cách đỡ chiếu sau, cách nào hợp lệ?',
  },
  'i03.n.contrast.black': {
    en: 'Black to move. Which move wins material in two moves?',
    vi: 'Đen đi. Nước nào thắng quân trong hai nước?',
  },
  'i03.n.contrast.red': {
    en: 'Red to move. Which move wins material in two moves?',
    vi: 'Đỏ đi. Nước nào thắng quân trong hai nước?',
  },
  'i03.n.mate.black': {
    en: 'Black to move. Checkmate in two moves.',
    vi: 'Đen đi. Hãy chiếu bí trong hai nước.',
  },
  'i03.n.mate.red': {
    en: 'Red to move. Checkmate in two moves.',
    vi: 'Đỏ đi. Hãy chiếu bí trong hai nước.',
  },
  'i03.o.cannon': {
    en: 'The Cannon still checks.',
    vi: 'Pháo vẫn chiếu.',
  },
  'i03.o.disc': {
    en: 'Your Horse clears the way for your Chariot to attack and gives your Cannon a screen to check the General. Your opponent cannot stop both threats.',
    vi: 'Mã của bạn vừa mở đường cho Xe tấn công vừa làm ngòi cho Pháo chiếu. Đối phương không thể đỡ cả hai đòn.',
  },
  'i03.o.horse': {
    en: 'The Horse still checks.',
    vi: 'Mã vẫn chiếu.',
  },
  'i03.o.king': {
    en: 'Move the General',
    vi: 'Di chuyển Tướng',
  },
  'i03.o.king.yes': {
    en: 'Here only a General move answers both checks.',
    vi: 'Ở đây chỉ nước đi của Tướng mới đỡ được cả hai nước chiếu.',
  },
  'i03.o.loss': {
    en: 'Your Horse gives check, but your Cannon still has no screen. Your opponent can answer the check and win material.',
    vi: 'Mã của bạn chiếu nhưng Pháo vẫn thiếu ngòi. Đối phương có thể đỡ chiếu rồi thắng quân.',
  },
  'i03.o.none': {
    en: 'Your Horse opens the line for your Chariot, but your Cannon still has no screen. You win nothing in two moves.',
    vi: 'Mã mở đường cho Xe nhưng Pháo của bạn vẫn thiếu ngòi. Bạn không thắng được gì trong hai nước.',
  },
  'i03.o.rook': {
    en: 'The Chariot still checks.',
    vi: 'Xe vẫn chiếu.',
  },
  'i03.p.answer': {
    en: 'How can you answer this double check?',
    vi: 'Bạn đỡ nước chiếu kép này bằng cách nào?',
  },
  'i03.p.battery': {
    en: 'Stop your opponent’s discovered attack without losing material.',
    vi: 'Hãy ngăn đòn mở của đối phương mà không mất quân.',
  },
  'i03.p.disc.mat': {
    en: 'Win material in two moves. Look for a move that opens an attack by another piece.',
    vi: 'Thắng quân trong hai nước. Hãy tìm một nước đi mở đường tấn công cho một quân khác.',
  },
  'i03.p.disc.mate': {
    en: 'Checkmate in two moves. Look for a move that lets another piece give check.',
    vi: 'Chiếu bí trong hai nước. Hãy tìm một nước đi để một quân khác chiếu Tướng.',
  },
  'i03.p.double': {
    en: 'Checkmate in two moves. Look for a double check.',
    vi: 'Chiếu bí trong hai nước. Hãy tìm nước chiếu kép.',
  },
  'i03.p.ss': {
    en: 'Two pieces check your General. Tap every point it can legally move to.',
    vi: 'Hai quân cùng chiếu Tướng của bạn. Chạm vào mọi điểm Tướng có thể đi hợp lệ.',
  },
  'i03.r.answer.fails': {
    en: 'This gets out of check, but your opponent has a reply that wins material or gives mate.',
    vi: 'Nước này thoát chiếu, nhưng đối phương có nước đáp thắng quân hoặc chiếu bí.',
  },
  'i03.r.answer.ok': {
    en: 'Your General takes the front Cannon, leaving the rear Cannon without a screen. You escape both checks without losing material.',
    vi: 'Tướng của bạn ăn Pháo trước khiến Pháo sau mất ngòi. Bạn thoát cả hai nước chiếu mà không mất quân.',
  },
  'i03.r.attack': {
    en: 'You attack the front piece. The discovered attack no longer wins material.',
    vi: 'Bạn tấn công quân phía trước. Đòn mở không còn thắng được quân.',
  },
  'i03.r.block': {
    en: 'Your piece blocks the Chariot’s line even after the front piece moves away.',
    vi: 'Quân của bạn vẫn chặn đường Xe đối phương sau khi quân phía trước rời đi.',
  },
  'i03.r.check': {
    en: 'Your opponent must answer your check. The discovered attack no longer wins material.',
    vi: 'Đối phương phải đỡ chiếu. Đòn mở không còn thắng được quân.',
  },
  'i03.r.screen': {
    en: 'You add a screen. The opposing Cannon would have two screens and needs exactly one.',
    vi: 'Bạn thêm một ngòi. Pháo đối phương sẽ có hai ngòi trong khi chỉ cần đúng một ngòi.',
  },
  'i03.r.takefront': {
    en: 'You take the front piece before it can open the Cannon’s attack.',
    vi: 'Bạn ăn quân phía trước nên quân đó không kịp mở đường cho Pháo đối phương.',
  },
  'i03.r.target': {
    en: 'You move your General off the line of attack.',
    vi: 'Bạn đưa Tướng ra khỏi đường tấn công.',
  },
  'i03.r.trade': {
    en: 'You risk a small loss of material. Check what each side takes after the attack.',
    vi: 'Bạn có thể bị thiệt quân một chút. Hãy xem mỗi bên ăn được quân gì sau đòn tấn công.',
  },
  'i03.title': {
    en: 'Discovered attacks and double check',
    vi: 'Đòn mở và chiếu kép',
  },
  'i03l1-01.text': {
    en: 'In a discovered check one piece moves, and a different piece gives the check. Here the Horse has jumped off the file, and the Chariot behind it now attacks the General. The check must be answered first, so the piece that moved is free to do damage. Here there is no answer left: it is checkmate.',
    vi: 'Chiếu mở là khi một quân di chuyển nhưng một quân khác lại chiếu Tướng. Ở đây Mã vừa nhảy ra khỏi cột, và Xe phía sau nó giờ tấn công Tướng. Đối phương phải đỡ nước chiếu trước, nên quân vừa đi được tự do gây thiệt hại. Ở đây không còn cách đỡ nào: chiếu bí.',
  },
  'i03l1-02.text': {
    en: 'A Cannon can also make a discovered attack. It needs exactly one screen, so you can move a piece onto an empty line or move one of two pieces off it. Here H6-4 makes your Horse the screen. Your Cannon now attacks the enemy Horse.',
    vi: 'Pháo cũng có thể tạo đòn mở. Pháo cần đúng một ngòi, nên bạn có thể đưa một quân vào giữa Pháo và mục tiêu hoặc rút bớt một quân khi có hai quân ở giữa. Ở đây M6/4 đưa Mã của bạn vào làm ngòi. Pháo của bạn giờ tấn công Mã đối phương.',
  },
  'i03l1-03.x': {
    en: 'With C5-3 your Cannon takes the Soldier and clears the rank for your Chariot to give check. Only A5-4 blocks the check. Your Chariot takes the Advisor for mate.',
    vi: 'Với P5/3, Pháo ăn Tốt và mở đường ngang cho Xe chiếu. Chỉ có S5/4 chặn được nước chiếu. Xe của bạn ăn Sĩ chiếu bí.',
  },
  'i03l1-04.x': {
    en: 'H5+3 moves your Horse off the central file so your Chariot gives check. Your opponent must block with C3=5. Your Chariot takes the Cannon for mate.',
    vi: 'M5.3 đưa Mã ra khỏi cột giữa để Xe chiếu. Đối phương buộc phải chặn bằng P3-5. Xe của bạn ăn Pháo chiếu bí.',
  },
  'i03l1-05.x': {
    en: 'H5-3 opens the central file for your Chariot to give check. Your Horse also attacks the opposing Horse. After K5=4, your Horse takes it with H3+4.',
    vi: 'M5/3 mở cột giữa cho Xe chiếu. Mã của bạn cũng tấn công Mã đối phương. Sau Tg5-4, Mã của bạn ăn Mã đối phương bằng M3.4.',
  },
  'i03l1-06.tempt': {
    en: 'After H7-8, your opponent replies H7+6 and you lose material.',
    vi: 'Sau M7/8, đối phương đáp M7.6 và bạn mất quân.',
  },
  'i03l1-06.x': {
    en: 'H7+5 gives your Cannon a screen to check the General. Your Horse also attacks the enemy Horse, so every reply loses material. If the Advisor steps in to block, your Horse takes the enemy Horse.',
    vi: 'M7.5 đưa Mã vào làm ngòi cho Pháo chiếu. Mã của bạn còn tấn công Mã đối phương nên đối phương đỡ cách nào cũng mất quân. Nếu Sĩ lên chặn, Mã của bạn ăn Mã đối phương.',
  },
  'i03l1-07.tempt': {
    en: 'After K6=5, your opponent replies C1-2. Your Horse still stands between your Cannon and the opposing General along with your Soldier. You win nothing.',
    vi: 'Sau Tg6-5, đối phương đáp P1/2. Mã và Tốt của bạn vẫn nằm giữa Pháo của bạn và Tướng đối phương. Bạn không thắng được gì.',
  },
  'i03l1-07.x': {
    en: 'H5-3 leaves only your Soldier as a screen, so your Cannon gives check. Your Horse attacks the opposing Horse. If the Advisor blocks with A4-5, H3+4 takes that Horse.',
    vi: 'M5/3 chỉ để lại Tốt làm ngòi nên Pháo của bạn chiếu. Mã của bạn tấn công Mã đối phương. Nếu Sĩ chặn bằng S4/5, M3.4 ăn Mã đối phương.',
  },
  'i03l1-08.tempt': {
    en: 'After R2=3, your opponent replies R8+4 and you lose material.',
    vi: 'Sau X2-3, đối phương đáp X8.4 và bạn mất quân.',
  },
  'i03l1-08.x': {
    en: 'H5+7 moves your Horse off the central file so your Chariot gives check. Your opponent must block with C7=5. Your Chariot takes the Cannon for mate.',
    vi: 'M5.7 đưa Mã ra khỏi cột giữa để Xe chiếu. Đối phương buộc phải chặn bằng P7-5. Xe của bạn ăn Pháo chiếu bí.',
  },
  'i03l1-10.tempt': {
    en: 'After R7=8, your opponent replies C5+7. The Cannon uses your Horse as a screen to take your Chariot. You lose material.',
    vi: 'Sau X7-8, đối phương đáp P5.7. Pháo dùng Mã của bạn làm ngòi để ăn Xe của bạn. Bạn mất quân.',
  },
  'i03l1-10.x': {
    en: 'H5-3 gives check with your Horse and opens the central file for your Chariot. C3=7 blocks your Horse’s leg. R5+7 takes the other Cannon.',
    vi: 'M5/3 vừa chiếu bằng Mã vừa mở cột giữa cho Xe. P3-7 chặn chân Mã của bạn. X5.7 ăn Pháo còn lại.',
  },
  'i03l1.title': {
    en: 'Discovered attacks',
    vi: 'Đòn mở',
  },
  'i03l2-01.text': {
    en: 'In double check two pieces check the General at once. Here the Chariot checks and also serves as the screen for the Cannon behind it. There is no reply. It is checkmate.',
    vi: 'Chiếu kép là khi hai quân cùng chiếu Tướng. Ở đây Xe vừa chiếu vừa làm ngòi cho Pháo phía sau chiếu. Không còn cách đỡ. Đây là chiếu bí.',
  },
  'i03l2-02.text': {
    en: 'A Horse and a Chariot give double check. If your Chariot takes the Horse with R2=7, the enemy Chariot still checks. If your Horse blocks the Chariot with H7-5, the enemy Horse still checks. Your General must move to one of the two marked points.',
    vi: 'Mã và Xe đối phương chiếu kép. Nếu Xe của bạn ăn Mã bằng X2-7, Xe đối phương vẫn chiếu. Nếu Mã của bạn chặn Xe bằng M7/5, Mã đối phương vẫn chiếu. Tướng của bạn phải đi đến một trong hai điểm được đánh dấu.',
  },
  'i03l2-03.text': {
    en: 'The General usually has to move in double check. Here the enemy Chariot gives check and serves as the screen for the Cannon on the same file. R8=5 stops both checks because your Chariot blocks the enemy Chariot and gives the Cannon a second screen. If a piece other than your General takes the checking Chariot, it becomes the new screen and the Cannon still checks.',
    vi: 'Khi bị chiếu kép, Tướng thường phải di chuyển. Ở đây Xe đối phương vừa chiếu vừa làm ngòi cho Pháo trên cùng một cột. X8-5 đỡ được cả hai nước chiếu vì Xe của bạn vừa chặn Xe đối phương vừa tạo thêm một ngòi cho Pháo. Nếu một quân khác ngoài Tướng ăn Xe đang chiếu, quân đó trở thành ngòi mới và Pháo vẫn chiếu.',
  },
  'i03l2-04.x': {
    en: 'R4+2 gives check with your Chariot and makes it the screen for your Cannon to give check too. The General must move with K4+1. Your Horse jumps to the point the Chariot left and gives mate.',
    vi: 'X4.2 đưa Xe lên chiếu và làm ngòi cho Pháo cùng chiếu. Tướng buộc phải đi Tg4.1. Mã nhảy đến điểm Xe vừa rời để chiếu bí.',
  },
  'i03l2-05.x': {
    en: 'P6=5 gives check with your Soldier and makes it the screen for your Cannon to give check too. The only reply is K5=4. Your Chariot moves across to the General’s new file for mate.',
    vi: 'B6-5 đưa Tốt sang chiếu và làm ngòi cho Pháo cùng chiếu. Đối phương chỉ có thể đáp Tg5-4. Xe đi ngang đến cột Tướng vừa sang để chiếu bí.',
  },
  'i03l2-06.0': {
    en: 'Take the Horse with the Chariot: R9=3',
    vi: 'Dùng Xe ăn Mã: X9-3',
  },
  'i03l2-06.1': {
    en: 'Block the Chariot with the Elephant: E7-5',
    vi: 'Dùng Tượng chặn Xe: T7/5',
  },
  'i03l2-07.tempt': {
    en: 'After R5=4, your opponent replies R9-1 and you win nothing.',
    vi: 'Sau X5-4, đối phương đáp X9/1 và bạn không thắng được gì.',
  },
  'i03l2-07.x': {
    en: 'R5=6 gives double check with your Chariot and the Cannon behind it. Only A5+4 stops both checks, as the Advisor blocks the Chariot and gives the Cannon a second screen. Your Chariot takes the Advisor for mate.',
    vi: 'X5-6 đưa Xe sang làm ngòi cho Pháo, tạo thành nước chiếu kép. Chỉ S5.4 đỡ được cả hai nước chiếu vì Sĩ vừa chặn Xe vừa tạo thêm một ngòi cho Pháo. Xe của bạn ăn Sĩ chiếu bí.',
  },
  'i03l2-08.x': {
    en: 'Your General must escape both the Horse and the Chariot. The Chariot still attacks the points directly ahead and behind. Only the two points to either side are safe.',
    vi: 'Tướng của bạn phải thoát cả hai nước chiếu của Mã và Xe. Xe vẫn khống chế hai điểm ngay trước và sau Tướng. Chỉ hai điểm hai bên Tướng là an toàn.',
  },
  'i03l2-09.tempt': {
    en: 'After K5=4, your opponent replies +C=1 and you lose material.',
    vi: 'Sau Tg5-4, đối phương đáp Pt-1 và bạn mất quân.',
  },
  'i03l2-10.tempt': {
    en: 'After H6+5, your opponent replies K4=5 and you lose material.',
    vi: 'Sau M6.5, đối phương đáp Tg4-5 và bạn mất quân.',
  },
  'i03l2-10.x': {
    en: 'H6+8 gives check with your Horse and clears the file for your Chariot to give check too. The only reply is K4=5. Your Chariot moves to the central file for mate.',
    vi: 'M6.8 vừa dùng Mã chiếu vừa mở đường cho Xe cùng chiếu. Đối phương chỉ có thể đáp Tg4-5. Xe đi ngang vào cột giữa chiếu bí.',
  },
  'i03l2.title': {
    en: 'Double check',
    vi: 'Chiếu kép',
  },
  'i03l3-01.text': {
    en: 'A battery pairs a Chariot or Cannon with a friendly piece that can open its attack. Here your opponent threatens H3+5. The Horse becomes a screen for the Cannon to give check. How can you stop a discovered attack? You can move the target away, block the line or add a screen so a Cannon has two. You can also take the front piece, attack the front piece, or give check.',
    vi: 'Trong thế đòn mở, một quân có thể mở đường tấn công cho Xe hoặc Pháo cùng bên. Ở đây, đối phương dọa đi M3.5. Mã làm ngòi cho Pháo chiếu. Làm sao để ngăn đòn mở? Bạn có thể đưa mục tiêu ra khỏi đường tấn công, chặn đường hoặc thêm một ngòi để Pháo có hai ngòi. Bạn cũng có thể ăn quân phía trước, tấn công quân phía trước, hoặc chiếu lại.',
  },
  'i03l3-02.ok': {
    en: 'C5=6 puts your Cannon between the opposing Chariot and your General. When the Horse moves away, your Cannon still blocks the check.',
    vi: 'P5-6 đưa Pháo vào giữa Xe đối phương và Tướng của bạn. Khi Mã rời đi, Pháo vẫn chặn đường chiếu.',
  },
  'i03l3-03.ok': {
    en: 'C4=6 adds your Cannon to the file. When the opposing Horse moves away, your Cannon and the opposing Soldier remain. With two screens, the opposing Cannon cannot give check.',
    vi: 'P4-6 đưa Pháo của bạn vào cùng cột. Khi Mã đối phương rời đi, Pháo của bạn và Tốt đối phương vẫn còn đó. Với hai ngòi, Pháo đối phương không thể chiếu.',
  },
  'i03l3-04.tempt': {
    en: 'After +C+1, your opponent replies +C+2. The front Cannon takes your rear Cannon and opens an attack on your Chariot. You lose material.',
    vi: 'Sau Pt.1, đối phương đáp Pt.2. Pháo trước ăn Pháo sau của bạn và mở đường tấn công Xe của bạn. Bạn mất quân.',
  },
  'i03l3-05.tempt': {
    en: 'After R9=8, your opponent plays H4+3: the Horse moves away, the Chariot gives check, and you get checkmated.',
    vi: 'Sau X9-8, đối phương đi M4.3: Mã rời đi, Xe chiếu, và bạn bị chiếu bí.',
  },
  'i03l3-06.tempt': {
    en: 'After +H+6, your opponent replies H5+4. The Horse opens the central file for the Chariot to give check. You lose material.',
    vi: 'Sau Mt.6, đối phương đáp M5.4. Mã mở cột giữa cho Xe chiếu. Bạn mất quân.',
  },
  'i03l3-07.tempt': {
    en: 'After R5=3, your opponent replies H4+3. The Horse opens the file for the Chariot to give check. You lose material.',
    vi: 'Sau X5-3, đối phương đáp M4.3. Mã mở đường cho Xe chiếu. Bạn mất quân.',
  },
  'i03l3-08.tempt': {
    en: 'After R8-1, your opponent replies C7=9. The Cannon takes one of your Horses. The Chariot now attacks your other Horse. You lose material.',
    vi: 'Sau X8/1, đối phương đáp P7-9. Pháo ăn một trong hai Mã của bạn. Giờ Xe tấn công Mã còn lại của bạn. Bạn mất quân.',
  },
  'i03l3.title': {
    en: 'Defusing a battery',
    vi: 'Hóa giải thế đòn mở',
  },
  // ---------- end i03 ----------
  // ---------- i04 (S3.5.d) ----------
  'i04.c.overload': {
    en: 'One enemy piece guards two others. Which move wins material in two moves?',
    vi: 'Một quân đối phương bảo vệ hai quân khác. Nước nào giúp bạn thắng quân sau hai nước?',
  },
  'i04.c.sac': {
    en: 'What does your opponent threaten? Which move keeps your material safe?',
    vi: 'Đối phương đang dọa gì? Nước nào giúp bạn giữ được quân?',
  },
  'i04.desc': {
    en: 'Find the defender, then decide whether to capture it, draw it away or lure the General into a trap.',
    vi: 'Tìm quân bảo vệ rồi quyết định nên ăn quân đó, đánh lạc hướng nó hay dụ Tướng vào bẫy.',
  },
  'i04.fb.decoy.error': {
    en: 'Where would the General be trapped? Work back from that point.',
    vi: 'Tướng sẽ hết đường thoát ở điểm nào? Hãy tính ngược từ điểm đó.',
  },
  'i04.fb.decoy.key': {
    en: 'When your opponent takes the bait, look again at the General’s escape routes.',
    vi: 'Khi đối phương ăn mồi, hãy xem lại các đường thoát của Tướng.',
  },
  'i04.fb.decoy.purpose': {
    en: 'You offer a piece to draw an enemy piece onto the point you need for mate.',
    vi: 'Bạn thí quân để dụ một quân đối phương đến đúng điểm cần thiết cho đòn chiếu bí.',
  },
  'i04.fb.deflect.error': {
    en: 'If you take the target now, which piece can take back?',
    vi: 'Nếu bạn ăn ngay quân mục tiêu, quân nào có thể ăn lại?',
  },
  'i04.fb.deflect.key': {
    en: 'Watch how your opponent answers the threat. Which piece loses its defender?',
    vi: 'Hãy xem đối phương đỡ đòn ra sao. Quân nào vừa mất quân bảo vệ?',
  },
  'i04.fb.deflect.mate.error': {
    en: 'Which defender could capture your checking piece? Find a way to draw it away first.',
    vi: 'Quân nào có thể ăn quân chiếu của bạn? Hãy tìm cách kéo quân đó đi trước.',
  },
  'i04.fb.deflect.mate.key': {
    en: 'The defender takes back and leaves the mating point unguarded.',
    vi: 'Quân bảo vệ ăn lại nên không còn giữ được điểm chiếu bí.',
  },
  'i04.fb.deflect.mate.purpose': {
    en: 'You draw the defender away so your next check is mate.',
    vi: 'Bạn kéo quân bảo vệ đi để nước chiếu tiếp theo thành chiếu bí.',
  },
  'i04.fb.deflect.purpose': {
    en: 'You force the defender away and win the piece it guarded.',
    vi: 'Bạn buộc quân bảo vệ rời đi rồi ăn quân mà nó bảo vệ.',
  },
  'i04.fb.overload.error': {
    en: 'Try the captures in both orders. How much do you give up each time?',
    vi: 'Hãy thử cả hai thứ tự ăn quân. Mỗi lần bạn phải đổi những quân nào?',
  },
  'i04.fb.overload.key': {
    en: 'Once the defender takes back, it can no longer protect the second target.',
    vi: 'Khi quân bảo vệ ăn lại, nó không còn giữ được mục tiêu thứ hai.',
  },
  'i04.fb.overload.purpose': {
    en: 'You win material by making one piece choose between two targets.',
    vi: 'Bạn thắng quân bằng cách buộc một quân đối phương phải chọn bảo vệ một trong hai mục tiêu.',
  },
  'i04.fb.remove.error': {
    en: 'Look beyond the nearest piece. Which enemy piece can actually take back?',
    vi: 'Hãy nhìn cả những quân ở xa. Quân nào của đối phương thực sự có thể ăn lại?',
  },
  'i04.fb.remove.key': {
    en: 'Your opponent takes back, but the piece that guarded your target is gone.',
    vi: 'Đối phương ăn lại, nhưng quân bảo vệ mục tiêu của bạn đã bị loại.',
  },
  'i04.fb.remove.mate.error': {
    en: 'Imagine giving the last check right away. What could take your checking piece?',
    vi: 'Thử chiếu ngay nước cuối. Quân nào có thể ăn quân đang chiếu?',
  },
  'i04.fb.remove.mate.key': {
    en: 'The piece that takes back cannot cover the point where you give mate.',
    vi: 'Quân ăn lại không giữ được điểm bạn dùng để chiếu bí.',
  },
  'i04.fb.remove.mate.purpose': {
    en: 'You capture the defender that could stop the mating check.',
    vi: 'Bạn ăn quân có thể ngăn đòn chiếu bí.',
  },
  'i04.fb.remove.purpose': {
    en: 'You remove the defender first, then take the piece it guarded.',
    vi: 'Bạn loại quân bảo vệ trước rồi ăn quân mà nó bảo vệ.',
  },
  'i04.fb.sac.error': {
    en: 'After your opponent takes the piece you offer, what have you gained?',
    vi: 'Sau khi đối phương ăn quân bạn thí, bạn được gì?',
  },
  'i04.fb.sac.key': {
    en: 'Check the reply your opponent was threatening. It no longer works.',
    vi: 'Hãy tính lại nước đối phương vừa dọa đi. Giờ nước đó không còn hiệu quả.',
  },
  'i04.fb.sac.purpose': {
    en: 'You meet the threat without giving up material.',
    vi: 'Bạn hóa giải mối đe dọa mà vẫn giữ được quân.',
  },
  'i04.fb.works.error': {
    en: 'A check alone proves little. Can you force mate after every reply?',
    vi: 'Chiếu thôi chưa đủ. Bạn có thể ép chiếu bí sau mọi cách đỡ không?',
  },
  'i04.fb.works.key': {
    en: 'The General takes the offered piece and steps into the mating attack.',
    vi: 'Tướng ăn quân thí và bước vào lưới chiếu bí.',
  },
  'i04.fb.works.purpose': {
    en: 'The sacrifice works because you can force mate on the next move.',
    vi: 'Thí quân ở đây có lợi vì bạn chắc chắn chiếu bí được ngay nước sau.',
  },
  'i04.h.decoy': {
    en: 'On which point would an enemy piece help you give mate?',
    vi: 'Ở điểm nào thì một quân đối phương lại giúp bạn chiếu bí?',
  },
  'i04.h.deflect': {
    en: 'Can you force the defender to leave its post?',
    vi: 'Bạn có thể buộc quân bảo vệ rời vị trí không?',
  },
  'i04.h.overload': {
    en: 'Look for one piece guarding two others. Which target should you take first?',
    vi: 'Tìm một quân đang bảo vệ hai quân khác. Bạn nên ăn quân nào trước?',
  },
  'i04.h.remove': {
    en: 'Imagine taking your target. Can you capture the piece that would take back first?',
    vi: 'Thử hình dung bạn ăn quân mục tiêu. Bạn có thể loại quân sẽ ăn lại trước không?',
  },
  'i04.h.remove.mate': {
    en: 'Imagine giving the final check now. Which enemy piece guards the point where your checking piece would land? Remove that defender first.',
    vi: 'Thử hình dung bạn chiếu ngay nước cuối. Quân nào của đối phương đang giữ điểm mà quân chiếu của bạn sẽ đến? Hãy loại quân bảo vệ đó trước.',
  },
  'i04.h.sac': {
    en: 'Find the threat first. Does giving up a piece with check really stop it?',
    vi: 'Hãy tìm mối đe dọa trước. Thí quân chiếu Tướng có thực sự hóa giải được không?',
  },
  'i04.o.check': {
    en: 'Your opponent can take the piece giving check. You lose at least two points of material.',
    vi: 'Đối phương có thể ăn quân đang chiếu. Bạn thiệt ít nhất hai điểm về quân.',
  },
  'i04.o.ignores': {
    en: 'This leaves the threat unanswered and you lose material.',
    vi: 'Bạn bỏ qua mối đe dọa của đối phương nên mất quân.',
  },
  'i04.o.recapture': {
    en: 'That piece is defended. Your opponent takes back and you lose material.',
    vi: 'Quân đó có quân bảo vệ. Đối phương ăn lại và bạn mất quân.',
  },
  'i04.o.recapture.half': {
    en: 'The defender takes back. After the exchanges, you are slightly behind.',
    vi: 'Quân bảo vệ ăn lại. Sau khi đổi quân, bạn bị thiệt một chút.',
  },
  'i04.o.right': {
    en: 'Right! You win material in two moves because the defender can no longer protect the second target.',
    vi: 'Đúng rồi! Bạn thắng quân sau hai nước vì quân bảo vệ không còn giữ được mục tiêu thứ hai.',
  },
  'i04.o.right.sac': {
    en: 'Right! You stop the threat and keep your material.',
    vi: 'Đúng rồi! Bạn hóa giải mối đe dọa và giữ được quân.',
  },
  'i04.p.decoy.mate3': {
    en: 'Mate in three moves. Offer a piece as bait on the first move.',
    vi: 'Chiếu bí sau ba nước. Nước đầu tiên hãy dùng một quân làm mồi nhử.',
  },
  'i04.p.deflect': {
    en: 'Win material in two moves. Draw the defender away from the piece it guards.',
    vi: 'Thắng quân sau hai nước. Hãy kéo quân bảo vệ ra xa quân mà nó bảo vệ.',
  },
  'i04.p.overload': {
    en: 'Win material in two moves. One enemy piece guards two others.',
    vi: 'Thắng quân sau hai nước. Một quân đối phương đang bảo vệ hai quân khác.',
  },
  'i04.p.remove': {
    en: 'Win material in two moves. Capture the defender of your target first.',
    vi: 'Thắng quân sau hai nước. Hãy ăn quân bảo vệ mục tiêu trước.',
  },
  'i04.p.remove.mate': {
    en: 'Mate in two moves. First capture the piece that could prevent mate.',
    vi: 'Chiếu bí sau hai nước. Trước tiên hãy ăn quân có thể ngăn đòn chiếu bí.',
  },
  'i04.p.sac': {
    en: 'Your opponent threatens to win material or give mate. A sacrifice with check looks tempting. Find a move that keeps your material safe.',
    vi: 'Đối phương dọa ăn quân hoặc chiếu bí. Thí quân chiếu Tướng có vẻ hấp dẫn. Hãy tìm nước giúp bạn giữ được quân.',
  },
  'i04.p.sac.mate': {
    en: 'Mate in two moves. Give up a piece on the first move.',
    vi: 'Chiếu bí sau hai nước. Hãy thí quân ở nước đầu tiên.',
  },
  'i04.p.works': {
    en: 'Mate in two moves. This time a sacrifice works. Check every reply before you play.',
    vi: 'Chiếu bí sau hai nước. Lần này thí quân có lợi. Hãy tính hết các cách đỡ trước khi đi.',
  },
  'i04.r.ok': {
    en: 'Good! Your opponent has no reply that wins material.',
    vi: 'Tốt lắm! Đối phương không có nước đáp nào thắng được quân.',
  },
  'i04.r.sac': {
    en: 'Your opponent takes the piece giving check and you lose material.',
    vi: 'Đối phương ăn quân đang chiếu và bạn mất quân.',
  },
  'i04.r.trade': {
    en: 'You lose a little in the exchange. Another move keeps all your material.',
    vi: 'Bạn hơi thiệt sau khi đổi quân. Có nước khác giúp bạn giữ được toàn bộ lực lượng.',
  },
  'i04.title': {
    en: 'Removing defenders, deflection, decoys and overload',
    vi: 'Loại quân bảo vệ, đánh lạc hướng, dụ quân và quá tải',
  },
  'i04-c01.tempt': {
    en: 'If you play H3+2 first, R2+6 answers it and you win nothing.',
    vi: 'Nếu bạn đi M3.2 trước, đối phương đáp X2.6 và bạn không thắng được gì.',
  },
  'i04-c01.x': {
    en: 'H1+3 takes the Chariot guarding the black Horse. After the other Chariot takes back, H3+2 wins the Horse.',
    vi: 'M1.3 ăn Xe bảo vệ Mã đen. Khi Xe kia ăn lại, M3.2 ăn được Mã.',
  },
  'i04-c02.tempt': {
    en: 'If you play R3+3 first, R8+7 answers it and you lose material.',
    vi: 'Nếu bạn đi X3.3 trước, đối phương đáp X8.7 và bạn mất quân.',
  },
  'i04-c02.x': {
    en: 'H4+5 removes the red Horse guarding the Cannon. The Chariot takes back but cannot protect the Cannon against R3+3.',
    vi: 'M4.5 loại Mã đỏ bảo vệ Pháo. Xe ăn lại nhưng không giữ được Pháo trước nước X3.3.',
  },
  'i04-c03.tempt': {
    en: 'If you play R8+4 first, C6=2 answers it and you lose material.',
    vi: 'Nếu bạn đi X8.4 trước, đối phương đáp P6-2 và bạn mất quân.',
  },
  'i04-c03.x': {
    en: 'R4+4 takes the Cannon that could use its own General as a screen. After the Advisor takes back, R8+4 gives mate.',
    vi: 'X4.4 ăn Pháo có thể dùng chính Tướng đen làm ngòi. Sau khi Sĩ ăn lại, X8.4 chiếu bí.',
  },
  'i04-c05.tempt': {
    en: 'If you play R6+4 first, H5+4 answers it and you lose material.',
    vi: 'Nếu bạn đi X6.4 trước, đối phương đáp M5.4 và bạn mất quân.',
  },
  'i04-c05.x': {
    en: 'C1=5 gives check using the black Horse as a screen. When that Horse moves away, R6+4 takes the Horse it guarded.',
    vi: 'P1-5 dùng Mã đen làm ngòi chiếu Tướng. Khi Mã đó rời đi, X6.4 ăn Mã mà nó vừa bảo vệ.',
  },
  'i04-c06.tempt': {
    en: 'If you play R3=5 first, the Advisor takes your Chariot with A6+5 and you lose material.',
    vi: 'Nếu bạn đi X3-5 trước, Sĩ ăn Xe bằng S6.5 và bạn mất quân.',
  },
  'i04-c06.x': {
    en: 'R4+4 takes the Advisor with check and forces the Red General to take the Chariot with K5=6. R3=5 moves the other Chariot out of the Horse’s way. The Horse now gives check and the Chariot covers both escape points. Checkmate!',
    vi: 'X4.4 ăn Sĩ chiếu Tướng, buộc Tướng Đỏ ăn Xe bằng Tg5-6. X3-5 bình Xe kia sang để mở chân Mã. Mã chiếu Tướng, còn Xe khống chế cả hai đường thoát. Chiếu bí!',
  },
  'i04-c07.error': {
    en: 'What stops the Horse from reaching the point it needs for mate? The Advisor in the centre of the palace blocks its leg. How can you make the Advisor move?',
    vi: 'Vì sao Mã chưa thể đến điểm cần thiết cho đòn chiếu bí? Sĩ ở tâm cung đang cản chân Mã. Làm sao buộc Sĩ rời đi?',
  },
  'i04-c07.key': {
    en: 'The Advisor must take the Chariot you sacrifice, freeing the Horse’s leg. The Horse can now move aside to uncover a check from the Chariot on the back rank.',
    vi: 'Sĩ buộc phải ăn Xe bạn thí nên không còn cản chân Mã. Giờ Mã có thể nhảy ra, mở đường cho Xe ở hàng cuối chiếu Tướng.',
  },
  'i04-c07.tempt': {
    en: 'If you play C1=6 first, R3=4 answers it and you win nothing.',
    vi: 'Nếu bạn đi P1-6 trước, đối phương đáp X3-4 và bạn không thắng được gì.',
  },
  'i04-c07.x': {
    en: 'The Advisor in the centre of the palace blocks your Horse’s leg. The sacrifice -R=6 forces the Advisor to take with A5+4, freeing the Horse. H5-4 uncovers a check from the Chariot on the back rank. The Horse covers the General’s escape point, so it is mate.',
    vi: 'Sĩ ở tâm cung đang cản chân Mã của bạn. Nước thí Xe Xs-6 buộc Sĩ ăn Xe bằng S5.4, mở chân Mã. M5/4 mở đường cho Xe ở hàng cuối chiếu Tướng. Mã khống chế đường thoát của Tướng nên đây là đòn chiếu bí.',
  },
  'i04-c08.tempt': {
    en: 'If you play R4+6 first, R4=6 answers it and you lose material.',
    vi: 'Nếu bạn đi X4.6 trước, đối phương đáp X4-6 và bạn mất quân.',
  },
  'i04-c08.x': {
    en: 'C2+2 attacks the red Chariot using the Horse as a screen. When the Chariot retreats, R4+6 wins the Horse it left behind.',
    vi: 'P2.2 dùng Mã làm ngòi để tấn công Xe đỏ. Khi Xe lùi về, X4.6 ăn được Mã mà Xe vừa bỏ lại.',
  },
  'i04-c09.tempt': {
    en: 'If you play C3=6 first, C4+8 answers it and you end up slightly behind after the exchange.',
    vi: 'Nếu bạn đi P3-6 trước, đối phương đáp P4.8 và bạn bị thiệt một chút sau khi đổi quân.',
  },
  'i04-c09.x': {
    en: 'C6+8 takes the Cannon and draws the Advisor away from the Horse. C3=6 then uses the black General as a screen to take that Horse.',
    vi: 'P6.8 ăn Pháo và kéo Sĩ ra xa Mã. Sau đó P3-6 dùng Tướng đen làm ngòi để ăn Mã.',
  },
  'i04-c10.tempt': {
    en: 'If you play R1=4 first, the Red Horse takes back with H4+6. You end up slightly behind after the exchanges.',
    vi: 'Nếu bạn đi X1-4 trước, Mã Đỏ ăn lại bằng M4.6. Sau khi đổi quân, bạn bị thiệt một chút.',
  },
  'i04-c10.x': {
    en: 'H9+7 takes the Cannon. When the Red Horse takes back with H4-3, it stops guarding the other Horse. R1=4 wins that Horse.',
    vi: 'M9.7 ăn Pháo. Khi Mã Đỏ ăn lại bằng M4/3, nó không còn bảo vệ Mã kia. X1-4 ăn được Mã đó.',
  },
  'i04-c11.tempt': {
    en: 'If you play R1+3 first, H7+6 answers it and you end up slightly behind after the exchange.',
    vi: 'Nếu bạn đi X1.3 trước, đối phương đáp M7.6 và bạn bị thiệt một chút sau khi đổi quân.',
  },
  'i04-c11.x': {
    en: 'C4+4 jumps over your Advisor to take the Cannon. The black Horse takes back and stops guarding the other Horse, so R1+3 wins it.',
    vi: 'P4.4 nhảy qua Sĩ của bạn để ăn Pháo. Mã đen ăn lại nên không còn bảo vệ Mã kia. X1.3 ăn được Mã đó.',
  },
  'i04-c13.tempt': {
    en: 'After R6+1, your opponent plays K5=4 and you lose material.',
    vi: 'Sau X6.1, đối phương đi Tg5-4 và bạn mất quân.',
  },
  'i04-c14.tempt': {
    en: 'After R4=5, your opponent plays K5+1 and you lose material.',
    vi: 'Sau X4-5, đối phương đi Tg5.1 và bạn mất quân.',
  },
  'i04-c15.tempt': {
    en: 'After R4=5, your opponent plays A6+5 and you lose material.',
    vi: 'Sau X4-5, đối phương đi S6.5 và bạn mất quân.',
  },
  'i04-p01.tempt': {
    en: 'If you play R7=6 first, H2+3 answers it and you get checkmated.',
    vi: 'Nếu bạn đi X7-6 trước, đối phương đáp M2.3 và bạn bị chiếu bí.',
  },
  'i04-p01.x': {
    en: 'H7+6 takes the Cannon with check and draws the black Chariot onto its point. R7+1 gives check again. After R4-1 blocks, R7=6 takes the Chariot for mate.',
    vi: 'M7.6 ăn Pháo chiếu Tướng và dụ Xe đen đến chỗ Pháo vừa đứng. X7.1 chiếu tiếp. Sau khi Xe đen đỡ bằng X4/1, X7-6 ăn Xe chiếu bí.',
  },
  'i04-p02.tempt': {
    en: 'If you play R4=5 first, A6-5 answers it and you lose material.',
    vi: 'Nếu bạn đi X4-5 trước, đối phương đáp S6/5 và bạn mất quân.',
  },
  'i04-p02.x': {
    en: 'R4+1 lures the General onto the Chariot’s point. P3+1 takes the Elephant with check and drives the General back to the centre file. H1-3 gives mate.',
    vi: 'X4.1 dụ Tướng đến chỗ Xe vừa tới. B3.1 ăn Tượng chiếu Tướng, buộc Tướng trở lại cột giữa. M1/3 chiếu bí.',
  },
  'i04l1-01.text': {
    en: 'The black Chariot guards the Horse beside it. Take the Chariot first with R2+4. When the Cannon takes back, it cannot guard the Horse next to it. Now R3+4 wins the Horse.',
    vi: 'Xe đen bảo vệ Mã bên cạnh. Đỏ đi X2.4 ăn Xe trước. Pháo ăn lại nhưng không thể bảo vệ Mã ngay bên cạnh. Giờ X3.4 ăn được Mã.',
  },
  'i04l1-02.text': {
    en: 'The Elephant stands closest to the black Horse, but it moves diagonally. The Chariot farther down the file guards the Horse. C8-3 jumps over the Horse to take that Chariot. After R2-2, H9-8 takes the Horse.',
    vi: 'Tượng đứng gần Mã đen nhất nhưng chỉ đi chéo. Chính Xe ở xa hơn trên cùng cột mới bảo vệ Mã. P8/3 nhảy qua Mã để ăn Xe đó. Sau X2/2, M9/8 ăn Mã.',
  },
  'i04l1-03.x': {
    en: 'R8+2 takes the Chariot guarding the black Cannon. When the Horse takes back, R9+2 wins the Cannon.',
    vi: 'X8.2 ăn Xe bảo vệ Pháo đen. Sau khi Mã ăn lại, X9.2 ăn được Pháo.',
  },
  'i04l1-04.prompt': {
    en: 'Your Chariot attacks the Red Cannon. Tap the Red piece that defends it.',
    vi: 'Xe của bạn đang tấn công Pháo Đỏ. Hãy chạm vào quân Đỏ đang bảo vệ Pháo đó.',
  },
  'i04l1-04.x': {
    en: 'If your Chariot takes the Cannon, the Red Horse can take back because its leg is clear. The Soldier is closer, but it cannot move diagonally.',
    vi: 'Nếu Xe của bạn ăn Pháo, Mã Đỏ có thể ăn lại vì không bị cản chân. Tốt ở gần hơn nhưng không đi chéo được.',
  },
  'i04l1-05.tempt': {
    en: 'If you play R5+1 first, the other Red Horse takes your Chariot with H6-5 and you lose material.',
    vi: 'Nếu bạn đi X5.1 trước, Mã Đỏ còn lại ăn Xe bằng M6/5 và bạn mất quân.',
  },
  'i04l1-05.x': {
    en: 'H5+4 takes the only defender of the other Red Horse. After the Red Chariot takes back with R7=6, the Horse exchange is even. Now R5+1 wins the unguarded Horse.',
    vi: 'M5.4 ăn Mã Đỏ duy nhất bảo vệ Mã kia. Xe Đỏ ăn lại bằng X7-6, hai bên đổi Mã ngang quân. Giờ X5.1 ăn được Mã không còn ai bảo vệ.',
  },
  'i04l1-06.tempt': {
    en: 'If you play C4=5 first, R5=1 answers it and you lose material.',
    vi: 'Nếu bạn đi P4-5 trước, đối phương đáp X5-1 và bạn mất quân.',
  },
  'i04l1-06.x': {
    en: '-R=5 removes the black Chariot that could take your Horse. The Elephant takes back, but cannot stop H2-4 from giving mate.',
    vi: 'Xs-5 loại Xe đen có thể ăn Mã của bạn. Tượng ăn lại nhưng không ngăn được M2/4 chiếu bí.',
  },
  'i04l1-08.tempt': {
    en: 'If you play R2-2 first, R8-4 answers it and you lose material.',
    vi: 'Nếu bạn đi X2/2 trước, đối phương đáp X8/4 và bạn mất quân.',
  },
  'i04l1-08.x': {
    en: 'The red Chariot guards a Cannon across the board. R2-6 takes that Chariot. After the other Cannon takes back, H6-8 wins the first Cannon.',
    vi: 'Xe đỏ bảo vệ một Pháo ở xa trên cùng hàng. X2/6 ăn Xe đó. Khi Pháo kia ăn lại, M6/8 ăn được Pháo thứ nhất.',
  },
  'i04l1.title': {
    en: 'Remove the defender',
    vi: 'Loại quân bảo vệ',
  },
  'i04l2-01.text': {
    en: 'Red gave up a Chariot to lure the black General forward. Look between the red Cannon and the General. Black’s own Advisor now serves as the screen for the check.',
    vi: 'Đỏ đã thí Xe để dụ Tướng đen tiến lên. Hãy nhìn giữa Pháo đỏ và Tướng đen. Chính Sĩ đen giờ làm ngòi cho Pháo chiếu.',
  },
  'i04l2-02.text': {
    en: 'A decoy draws a piece onto a bad point. Look at the black palace. Where would you like the General to stand when your next check comes? Think about what you could offer to lure it there.',
    vi: 'Đòn dụ quân kéo một quân đến vị trí bất lợi. Hãy nhìn cung Đen. Bạn muốn Tướng đứng ở đâu khi bạn chiếu tiếp? Hãy nghĩ xem có thể thí quân gì để dụ Tướng đến đó.',
  },
  'i04l2-03.text': {
    en: 'The black Chariot guards the Horse along the file. With R5=4 Red gives check. When the Chariot slides across to block with R1=6, it leaves the Horse behind. R4=9 takes the Horse. Drawing a defender away like this is called deflection.',
    vi: 'Xe đen bảo vệ Mã trên cùng cột. Đỏ đi X5-4 chiếu Tướng. Xe đen bình sang đỡ bằng X1-6 nên không còn bảo vệ Mã. X4-9 ăn Mã. Kéo quân bảo vệ đi như vậy gọi là đánh lạc hướng.',
  },
  'i04l2-04.x': {
    en: '+R+2 gives up the front Chariot to draw the second Advisor onto the same file. The rear Chariot takes that Advisor with R6+5 for mate.',
    vi: 'Xt.2 thí Xe trước để kéo Sĩ thứ hai vào cùng cột. Xe sau đi X6.5 ăn Sĩ đó và chiếu bí.',
  },
  'i04l2-05.x': {
    en: '+R+1 offers the front Chariot with check. The Advisor takes it, leaving the rear Chariot free to swing across with R4=6 and give mate.',
    vi: 'Xt.1 thí Xe trước để chiếu Tướng. Sĩ ăn Xe đó, và Xe sau bình sang bằng X4-6 để chiếu bí.',
  },
  'i04l2-06.tempt': {
    en: 'If you play R7-1 first, R4=3 answers it and you lose material.',
    vi: 'Nếu bạn đi X7/1 trước, đối phương đáp X4-3 và bạn mất quân.',
  },
  'i04l2-06.x': {
    en: 'R7+4 gives check. The red Chariot drops back to block, leaving the Cannon unguarded. R7-5 takes it.',
    vi: 'X7.4 chiếu Tướng. Xe đỏ lùi về đỡ chiếu nên bỏ mặc Pháo. X7/5 ăn Pháo.',
  },
  'i04l2-07.tempt': {
    en: 'If you play R2=6 first, K4+1 answers it and you lose material.',
    vi: 'Nếu bạn đi X2-6 trước, đối phương đáp Tg4.1 và bạn mất quân.',
  },
  'i04l2-07.x': {
    en: 'R5+6 lures the General to the centre file. R2+1 checks along the back rank. When the Elephant blocks with E9-7, R2=3 takes it for mate.',
    vi: 'X5.6 dụ Tướng vào cột giữa. X2.1 chiếu ngang ở hàng cuối. Khi Tượng đỡ bằng T9/7, X2-3 ăn Tượng chiếu bí.',
  },
  'i04l2-08.tempt': {
    en: 'If you play C6=5 first, K5=4 answers it and you lose material.',
    vi: 'Nếu bạn đi P6-5 trước, đối phương đáp Tg5-4 và bạn mất quân.',
  },
  'i04l2-08.x': {
    en: 'R2=4 takes the Advisor and lures the General onto its point. The other Chariot comes up beside the General with R3+4 for mate.',
    vi: 'X2-4 ăn Sĩ và dụ Tướng đến chỗ Sĩ vừa đứng. Xe kia tiến lên sát Tướng bằng X3.4 để chiếu bí.',
  },
  'i04l2-09.tempt': {
    en: 'If you play H3-4 first, H8-6 answers it and you lose material.',
    vi: 'Nếu bạn đi M3/4 trước, đối phương đáp M8/6 và bạn mất quân.',
  },
  'i04l2-09.x': {
    en: 'R6+2 draws the red Advisor out of the centre. It can no longer take the Horse when H8-6 gives mate.',
    vi: 'X6.2 kéo Sĩ đỏ ra khỏi tâm cung. Sĩ không còn ăn được Mã khi M8/6 chiếu bí.',
  },
  'i04l2.title': {
    en: 'Deflection and decoy',
    vi: 'Đánh lạc hướng và dụ quân',
  },
  'i04l3-01.text': {
    en: 'The black Horse guards both the Cannon and the other Horse. That is an overload. H4+2 takes the Cannon. If the defender takes back with H7+8, it leaves the other Horse unguarded and R5-3 wins it.',
    vi: 'Mã đen phải bảo vệ cả Pháo lẫn Mã kia nên bị quá tải. M4.2 ăn Pháo. Nếu Mã bảo vệ ăn lại bằng M7.8 thì Mã kia mất chỗ dựa và X5/3 ăn được Mã đó.',
  },
  'i04l3-02.x': {
    en: 'H5+4 trades Horses first. The black Horse that takes back was also guarding the Cannon. Now R9=2 wins it.',
    vi: 'M5.4 đổi Mã trước. Mã đen vừa ăn lại còn có nhiệm vụ bảo vệ Pháo. Giờ X9-2 ăn được Pháo.',
  },
  'i04l3-03.x': {
    en: 'H9+8 takes the Cannon. The red Horse that takes back leaves the other Horse exposed to R6+2.',
    vi: 'M9.8 ăn Pháo. Mã đỏ ăn lại nên không còn bảo vệ Mã kia. X6.2 ăn Mã đó.',
  },
  'i04l3-04.tempt': {
    en: 'If you play R9=7 first, H4-3 answers it and you end up slightly behind after the exchange.',
    vi: 'Nếu bạn đi X9-7 trước, đối phương đáp M4/3 và bạn bị thiệt một chút sau khi đổi quân.',
  },
  'i04l3-04.x': {
    en: 'H9+8 takes the Cannon before you commit your Chariot. Once the defending Horse takes back, R9=7 safely takes the other Horse.',
    vi: 'M9.8 ăn Pháo trước khi dùng Xe. Khi Mã bảo vệ ăn lại, X9-7 ăn Mã kia mà không mất Xe.',
  },
  'i04l3-06.tempt': {
    en: 'If you play R6+2 first, H2+4 answers it and you end up slightly behind after the exchange.',
    vi: 'Nếu bạn đi X6.2 trước, đối phương đáp M2.4 và bạn bị thiệt một chút sau khi đổi quân.',
  },
  'i04l3-06.x': {
    en: 'H9+7 takes the Cannon. The black Horse leaves the back rank to take back, so R6+2 wins the Horse it was guarding.',
    vi: 'M9.7 ăn Pháo. Mã đen rời hàng cuối để ăn lại nên X6.2 ăn được Mã mà nó vừa bảo vệ.',
  },
  'i04l3-07.tempt': {
    en: 'If you play R9-1 first, C4=6 answers it and you lose material.',
    vi: 'Nếu bạn đi X9/1 trước, đối phương đáp P4-6 và bạn mất quân.',
  },
  'i04l3-07.x': {
    en: 'H4+6 takes the Cannon and draws its defender away from the edge. R9-1 then takes the red Horse on the edge file.',
    vi: 'M4.6 ăn Pháo và kéo Mã bảo vệ ra xa biên. Sau đó X9/1 ăn Mã đỏ ở cột biên.',
  },
  'i04l3.title': {
    en: 'Overload',
    vi: 'Quân bảo vệ quá tải',
  },
  'i04l4-01.text': {
    en: 'Black threatens to take your Chariot with H3+5. R5=4 looks tempting because it gives check, but A5+6 takes the Chariot. Before you sacrifice, ask what you can force after the capture.',
    vi: 'Đen dọa đi M3.5 ăn Xe của bạn. X5-4 có vẻ hấp dẫn vì chiếu Tướng, nhưng S5.6 ăn ngay Xe. Trước khi thí quân, hãy tính xem sau khi đối phương ăn, bạn có thể ép đối phương đi đâu.',
  },
  'i04l4-03.tempt': {
    en: 'After C8-1, your opponent plays R3=2 and you lose material.',
    vi: 'Sau P8/1, đối phương đi X3-2 và bạn mất quân.',
  },
  'i04l4-04.tempt': {
    en: 'After H7-5, your opponent plays E7+5 and you lose material.',
    vi: 'Sau M7/5, đối phương đi T7.5 và bạn mất quân.',
  },
  'i04l4-05.tempt': {
    en: 'If you play R9=5 first, A6+5 answers it and you lose material.',
    vi: 'Nếu bạn đi X9-5 trước, đối phương đáp S6.5 và bạn mất quân.',
  },
  'i04l4-05.x': {
    en: 'P7=6 offers the Soldier to lure the red General one point sideways. R7+2 brings the Chariot beside it for mate.',
    vi: 'B7-6 thí Tốt để dụ Tướng đỏ sang ngang một điểm. X7.2 đưa Xe đến sát Tướng để chiếu bí.',
  },
  'i04l4-06.tempt': {
    en: 'After R8=5, your opponent plays A4-5 and you get checkmated.',
    vi: 'Sau X8-5, đối phương đi S4/5 và bạn bị chiếu bí.',
  },
  'i04l4-07.tempt': {
    en: 'After R6=5, your opponent plays A6+5 and you lose material.',
    vi: 'Sau X6-5, đối phương đi S6.5 và bạn mất quân.',
  },
  'i04l4.title': {
    en: 'When the sacrifice fails',
    vi: 'Khi thí quân thất bại',
  },
  // ---------- end i04 ----------
  // ---------- i05 (S3.6.a) ----------
  'i05-c01.tempt': {
    en: 'C3=6 checks, but the General escapes with K4=5.',
    vi: 'P3-6 chiếu nhưng Tướng thoát bằng Tg4-5.',
  },
  'i05-c01.x': {
    en: 'After K6=5 and the reply H9+8, C3=6 gives mate with the rear Cannon checking over the front one. The Cannon covers the file and a sideways step would face your General.',
    vi: 'Sau Tg6-5 và nước đáp M9.8, P3-6 chiếu bí bằng Pháo sau, dùng Pháo trước làm ngòi. Pháo khống chế đường dọc và nếu đi ngang thì Tướng sẽ đối mặt với Tướng bạn.',
  },
  'i05-c02.tempt': {
    en: 'C5=6 checks, but the General escapes with K4+1.',
    vi: 'P5-6 chiếu nhưng Tướng thoát bằng Tg4.1.',
  },
  'i05-c02.x': {
    en: 'After C6-3 and the reply A5+6, C5=6 gives mate with the rear Cannon checking over the front one. The Cannon covers the file, an Advisor blocks one exit, and a sideways step would face your General.',
    vi: 'Sau P6/3 và nước đáp S5.6, P5-6 chiếu bí bằng Pháo sau, dùng Pháo trước làm ngòi. Pháo khống chế đường dọc, Sĩ chắn một lối và nếu đi ngang thì Tướng sẽ đối mặt với Tướng bạn.',
  },
  'i05-c03.check': {
    en: 'C2+4 checks, but the General escapes with K4-1.',
    vi: 'P2.4 chiếu nhưng Tướng thoát bằng Tg4/1.',
  },
  'i05-c03.ok': {
    en: 'C2=6 gives mate with the rear Cannon checking over the front one. The Cannon covers the file and an Advisor blocks the side exit.',
    vi: 'P2-6 chiếu bí bằng Pháo sau, dùng Pháo trước làm ngòi. Pháo giữ đường dọc, còn Sĩ chắn lối thoát sang ngang.',
  },
  'i05-c04.tempt': {
    en: 'C3+5 checks, but E5-7 takes your Cannon and you lose material.',
    vi: 'P3.5 chiếu nhưng T5/7 bắt Pháo khiến bạn thiệt quân.',
  },
  'i05-c04.x': {
    en: 'After C7=5 and the reply C1=2, C3+5 gives mate with the Cannon checking over the enemy Advisor. The General is boxed in by two Advisors and a Chariot.',
    vi: 'Sau P7-5 và nước đáp P1-2, P3.5 dùng Sĩ đối phương làm ngòi cho Pháo chiếu bí. Tướng bị hai Sĩ và một Xe của mình vây kín.',
  },
  'i05-c05.tempt': {
    en: 'P6+1 checks, but the General escapes with K5=4.',
    vi: 'B6.1 chiếu nhưng Tướng thoát bằng Tg5-4.',
  },
  'i05-c05.x': {
    en: 'C9+6 gives mate with the Cannon checking over the enemy Cannon. The General is boxed in by a Horse, an Advisor and a Cannon.',
    vi: 'P9.6 dùng Pháo đối phương làm ngòi cho Pháo chiếu bí. Tướng bị Mã, Sĩ và Pháo của mình vây kín.',
  },
  'i05-c06.check': {
    en: 'C2=5 checks, but A5+4 moves the Advisor away and removes the screen.',
    vi: 'P2-5 chiếu nhưng S5.4 đưa Sĩ đi, rút ngòi Pháo.',
  },
  'i05-c06.ok': {
    en: 'C2+6 gives mate with the Cannon checking over the enemy Advisor. The General is boxed in by two Advisors and a Cannon.',
    vi: 'P2.6 dùng Sĩ đối phương làm ngòi cho Pháo chiếu bí. Tướng bị hai Sĩ và một Pháo của mình vây kín.',
  },
  'i05-c07.tempt': {
    en: 'R2+1 checks, but the General escapes with K5+1.',
    vi: 'X2.1 chiếu nhưng Tướng thoát bằng Tg5.1.',
  },
  'i05-c07.x': {
    en: 'After H4-6 and the reply K5=4, C7=6 gives mate with the Cannon checking over your Horse. The Cannon and Horse cover every exit.',
    vi: 'Sau M4/6 và nước đáp Tg5-4, P7-6 dùng Mã của bạn làm ngòi cho Pháo chiếu bí. Pháo và Mã khống chế mọi lối thoát.',
  },
  'i05-c08.tempt': {
    en: 'H6+8 checks, but the General escapes with K4=5.',
    vi: 'M6.8 chiếu nhưng Tướng thoát bằng Tg4-5.',
  },
  'i05-c08.x': {
    en: 'C8=6 gives mate with the Cannon checking over your Horse. The Cannon and Horse cover every exit.',
    vi: 'P8-6 dùng Mã của bạn làm ngòi cho Pháo chiếu bí. Pháo và Mã khống chế mọi lối thoát.',
  },
  'i05-c09.tempt': {
    en: 'C8=6 checks, but A4-5 moves the Advisor away and removes the screen.',
    vi: 'P8-6 chiếu nhưng S4/5 đưa Sĩ đi, rút ngòi Pháo.',
  },
  'i05-c09.x': {
    en: 'After C8=9 and the reply H1-2, C9+2 gives mate with the Cannon checking over your Horse. The Cannon and Horse cover every exit except the one blocked by an Advisor.',
    vi: 'Sau P8-9 và nước đáp M1/2, P9.2 dùng Mã của bạn làm ngòi cho Pháo chiếu bí. Pháo và Mã khống chế mọi lối thoát trừ điểm có Sĩ chắn.',
  },
  'i05-c10.tempt': {
    en: 'A5-4 prevents immediate mate, but after C3=6 you lose material.',
    vi: 'S5/4 tránh được nước chiếu bí trước mắt nhưng sau P3-6 bạn bị thiệt quân.',
  },
  'i05-c11.tempt': {
    en: 'P3+1 allows immediate mate with C9+6.',
    vi: 'B3.1 để đối phương chiếu bí ngay bằng P9.6.',
  },
  'i05-c12.tempt': {
    en: 'R8+2 allows immediate mate with C3=5.',
    vi: 'X8.2 để đối phương chiếu bí ngay bằng P3-5.',
  },
  'i05-c13.tempt': {
    en: 'A5-4 prevents immediate mate, but after C7=6 you lose material.',
    vi: 'S5/4 tránh được nước chiếu bí trước mắt nhưng sau P7-6 bạn bị thiệt quân.',
  },
  'i05-c14.tempt': {
    en: 'A6-5 allows immediate mate with C9=6.',
    vi: 'S6/5 để đối phương chiếu bí ngay bằng P9-6.',
  },
  'i05-c15.ok': {
    en: 'A5+4 removes the screen and keeps your Advisor away from the back rank, where the other Cannon could use it.',
    vi: 'S5.4 rút ngòi và tránh đưa Sĩ về hàng cuối, nơi Pháo kia có thể dùng Sĩ làm ngòi.',
  },
  'i05-c15.other': {
    en: 'A5+6 removes the screen but loses material. H6+4 takes your Advisor.',
    vi: 'S5.6 rút ngòi nhưng khiến bạn thiệt quân. M6.4 bắt Sĩ của bạn.',
  },
  'i05-c15.screen': {
    en: 'A5-4 stops this check but gives the other Cannon a screen. C8+2 checks over your Advisor for mate.',
    vi: 'S5/4 đỡ được nước chiếu này nhưng lại tạo ngòi cho Pháo kia. P8.2 dùng chính Sĩ của bạn làm ngòi để chiếu bí.',
  },
  'i05-c16.tempt': {
    en: 'R1=5 takes a Cannon but loses material. H4-5 takes your Chariot in return.',
    vi: 'X1-5 bắt Pháo nhưng khiến bạn thiệt quân. M4/5 bắt lại Xe của bạn.',
  },
  'i05.desc': {
    en: 'Learn three ways to mate with a Cannon and spot each threat one move early.',
    vi: 'Học ba cách chiếu bí bằng Pháo và nhận ra từng mối đe dọa trước một nước.',
  },
  'i05.fb.double.error': {
    en: 'Check the points off the line too. Two Cannons in line can still leave an escape.',
    vi: 'Hãy xét cả các điểm ngoài đường chiếu. Hai Pháo thẳng hàng vẫn có thể để hở lối thoát.',
  },
  'i05.fb.double.key': {
    en: 'The General cannot escape along the line of the two Cannons or step off it.',
    vi: 'Tướng không thể thoát dọc theo đường của hai Pháo hay bước ra khỏi đường đó.',
  },
  'i05.fb.double.purpose': {
    en: 'You line up two Cannons so the rear one checks over the front one.',
    vi: 'Bạn xếp hai Pháo thẳng hàng để Pháo sau chiếu qua Pháo trước.',
  },
  'i05.fb.horse.error': {
    en: 'Before you check, see where the Horse must stand to serve as the screen.',
    vi: 'Trước khi chiếu, hãy xem Mã cần đứng ở đâu để làm ngòi.',
  },
  'i05.fb.horse.key': {
    en: 'The General cannot escape the Cannon along the line, and every exit off the line is closed.',
    vi: 'Tướng không thể thoát dọc đường chiếu của Pháo, còn các lối ra ngoài đường đó đều bị khóa.',
  },
  'i05.fb.horse.purpose': {
    en: 'Your Cannon checks over your Horse, which stands between it and the enemy General.',
    vi: 'Mã của bạn đứng giữa Pháo và Tướng đối phương, làm ngòi cho Pháo chiếu.',
  },
  'i05.fb.smothered.error': {
    en: 'Look beyond the first check. Can a piece move away or block the Cannon?',
    vi: 'Hãy xét cả nước đỡ chiếu. Có quân nào rời đi hoặc chặn được Pháo không?',
  },
  'i05.fb.smothered.key': {
    en: 'The General cannot step away. Its own pieces fill every exit.',
    vi: 'Tướng không thể tránh chiếu vì quân nhà đã chặn hết lối thoát.',
  },
  'i05.fb.smothered.purpose': {
    en: 'Your Cannon uses one of the General’s own pieces as a screen.',
    vi: 'Pháo của bạn dùng một quân của đối phương làm ngòi để chiếu Tướng.',
  },
  'i05.fb.stop.error': {
    en: 'Check what your opponent can do next, even if you stop the first threat.',
    vi: 'Dù đã ngăn được đòn đầu tiên, hãy xem tiếp đối phương có thể đi gì.',
  },
  'i05.fb.stop.key': {
    en: 'Your opponent can no longer force a quick mate, and you keep your material.',
    vi: 'Đối phương không còn cách ép chiếu bí nhanh, còn bạn không bị thiệt quân.',
  },
  'i05.fb.stop.purpose': {
    en: 'You break up the attack before your opponent can give mate.',
    vi: 'Bạn phá thế tấn công trước khi đối phương kịp chiếu bí.',
  },
  'i05.h.double': {
    en: 'Look for a line where one Cannon can screen the other.',
    vi: 'Tìm đường để Pháo này làm ngòi cho Pháo kia.',
  },
  'i05.h.horse': {
    en: 'Look for a Horse that can screen a Cannon on the General’s line.',
    vi: 'Tìm cách dùng Mã làm ngòi cho Pháo trên cùng đường với Tướng.',
  },
  'i05.h.smothered': {
    en: 'Which piece blocking the General’s escape can you use as a screen?',
    vi: 'Quân nào đang chắn lối thoát của Tướng mà bạn có thể dùng làm ngòi?',
  },
  'i05.h.stop': {
    en: 'Imagine your opponent’s next check and look for a way to answer it in time.',
    vi: 'Hãy hình dung nước chiếu tiếp theo của đối phương và tìm cách đỡ kịp thời.',
  },
  'i05.n.answer.black': {
    en: 'Black to move. You are in check. Choose a safe reply.',
    vi: 'Đen đi. Bạn đang bị chiếu. Hãy chọn một cách đỡ an toàn.',
  },
  'i05.n.def.black': {
    en: 'Black to move. Find a safe move that keeps your material.',
    vi: 'Đen đi. Tìm nước đi an toàn mà không bị thiệt quân.',
  },
  'i05.n.def.red': {
    en: 'Red to move. Find a safe move that keeps your material.',
    vi: 'Đỏ đi. Tìm nước đi an toàn mà không bị thiệt quân.',
  },
  'i05.n.mate1.black': {
    en: 'Black to move. Checkmate in one move.',
    vi: 'Đen đi. Chiếu bí trong một nước.',
  },
  'i05.n.mate1.red': {
    en: 'Red to move. Checkmate in one move.',
    vi: 'Đỏ đi. Chiếu bí trong một nước.',
  },
  'i05.n.which.black': {
    en: 'Black to move. Which move is checkmate?',
    vi: 'Đen đi. Nước nào chiếu bí?',
  },
  'i05.n.which.red': {
    en: 'Red to move. Which move is checkmate?',
    vi: 'Đỏ đi. Nước nào chiếu bí?',
  },
  'i05.o.open': {
    en: 'Count the pieces between this Cannon and the General. There are none, so there is no check. A Cannon needs exactly one.',
    vi: 'Đếm số quân giữa Pháo này và Tướng. Không có quân nào nên Pháo không chiếu. Pháo cần đúng một quân làm ngòi.',
  },
  'i05.p.answer': {
    en: 'A Cannon is checking your General. How do you answer?',
    vi: 'Pháo đang chiếu Tướng bạn. Bạn đỡ thế nào?',
  },
  'i05.p.double.mate1': {
    en: 'Use the Double Cannon pattern to mate in one move.',
    vi: 'Dùng thế Trùng pháo để chiếu bí trong một nước.',
  },
  'i05.p.double.mate2': {
    en: 'Use the Double Cannon pattern to mate in two moves.',
    vi: 'Dùng thế Trùng pháo để chiếu bí trong hai nước.',
  },
  'i05.p.horse.screen': {
    en: 'Use your Horse as the Cannon’s screen to mate in one move.',
    vi: 'Dùng Mã làm ngòi cho Pháo chiếu bí trong một nước.',
  },
  'i05.p.horse.mate1': {
    en: 'Use the Horse behind Cannon pattern to mate in one move.',
    vi: 'Dùng thế Mã hậu pháo để chiếu bí trong một nước.',
  },
  'i05.p.horse.mate2': {
    en: 'Use the Horse behind Cannon pattern to mate in two moves.',
    vi: 'Dùng thế Mã hậu pháo để chiếu bí trong hai nước.',
  },
  'i05.p.smothered.mate1': {
    en: 'Use the Smothered General pattern to mate in one move.',
    vi: 'Dùng thế Muộn cung để chiếu bí trong một nước.',
  },
  'i05.p.smothered.mate2': {
    en: 'Use the Smothered General pattern to mate in two moves.',
    vi: 'Dùng thế Muộn cung để chiếu bí trong hai nước.',
  },
  'i05.p.stop': {
    en: 'Your opponent threatens mate. Stop it one move early.',
    vi: 'Đối phương dọa chiếu bí. Hãy ngăn trước một nước.',
  },
  'i05.p.stop.double': {
    en: 'Your opponent threatens mate with the Double Cannon pattern. Stop it one move early.',
    vi: 'Đối phương dọa chiếu bí bằng thế Trùng pháo. Hãy ngăn trước một nước.',
  },
  'i05.p.stop.horse': {
    en: 'Your opponent threatens mate with the Horse behind Cannon pattern. Stop it one move early.',
    vi: 'Đối phương dọa chiếu bí bằng thế Mã hậu pháo. Hãy ngăn trước một nước.',
  },
  'i05.p.stop.smothered': {
    en: 'Your opponent threatens mate with the Smothered General pattern. Stop it one move early.',
    vi: 'Đối phương dọa chiếu bí bằng thế Muộn cung. Hãy ngăn trước một nước.',
  },
  'i05.r.block': {
    en: 'You can now use another piece to answer the check.',
    vi: 'Giờ bạn có thể dùng quân khác để đỡ nước chiếu.',
  },
  'i05.r.check': {
    en: 'You check first. Your opponent must reply and cannot force mate in the next two moves.',
    vi: 'Bạn chiếu trước. Đối phương phải đỡ và không thể ép chiếu bí trong hai nước tới.',
  },
  'i05.r.exit': {
    en: 'Your General now has a point to escape to.',
    vi: 'Giờ Tướng bạn có một điểm để thoát.',
  },
  'i05.r.guard': {
    en: 'You can take the attacking piece when it arrives to give check.',
    vi: 'Bạn có thể bắt quân tấn công khi nó đến chiếu.',
  },
  'i05.r.loses': {
    en: 'You stop the immediate mate but lose material.',
    vi: 'Bạn tránh được nước chiếu bí trước mắt nhưng bị thiệt quân.',
  },
  'i05.r.mate': {
    en: 'Your opponent can mate in one move.',
    vi: 'Đối phương có thể chiếu bí trong một nước.',
  },
  'i05.r.mate2': {
    en: 'Your opponent can force mate in two moves.',
    vi: 'Đối phương có thể ép chiếu bí trong hai nước.',
  },
  'i05.r.stop': {
    en: 'Your opponent can no longer play the mating move.',
    vi: 'Đối phương không còn đi được nước chiếu bí đó.',
  },
  'i05.title': {
    en: 'Cannon mates and how to stop them',
    vi: 'Các thế chiếu bí bằng Pháo và cách hóa giải',
  },
  'i05l1-01.text': {
    en: 'In a Double Cannon, the rear Cannon checks over the front one. It also covers the point in front of the black General. An Advisor blocks one side, and on the other side the two Generals would face each other.',
    vi: 'Trong thế Trùng pháo, Pháo sau chiếu qua Pháo trước và khống chế cả điểm ngay trước Tướng đen. Một bên có Sĩ chắn, còn sang bên kia thì hai Tướng sẽ đối mặt.',
  },
  'i05l1-02.text': {
    en: 'Count the pieces between the Cannon on the central file and the General. There are none, so it needs one screen. C3=5 supplies it for a Double Cannon mate because both Advisors block the sides. Always check both sides for an escape.',
    vi: 'Hãy đếm số quân giữa Pháo ở lộ giữa và Tướng. Không có quân nào nên còn thiếu một ngòi. P3-5 đưa Pháo vào làm ngòi, tạo thế Trùng pháo chiếu bí vì hai Sĩ chắn hai bên. Luôn xét xem Tướng có thể thoát sang bên nào không.',
  },
  'i05l1-03.x': {
    en: 'C9=5 gives mate with the rear Cannon checking over the front one. The Cannon covers the file, an Advisor blocks one exit, and a sideways step would face your General.',
    vi: 'P9-5 chiếu bí bằng Pháo sau, dùng Pháo trước làm ngòi. Pháo khống chế đường dọc, Sĩ chắn một lối và nếu đi ngang thì Tướng sẽ đối mặt với Tướng bạn.',
  },
  'i05l1-04.x': {
    en: 'C2=6 gives mate with the rear Cannon checking over the front one. The Cannon covers the file and a sideways step would face your General.',
    vi: 'P2-6 chiếu bí bằng Pháo sau, dùng Pháo trước làm ngòi. Pháo khống chế đường dọc và nếu đi ngang thì Tướng sẽ đối mặt với Tướng bạn.',
  },
  'i05l1-05.tempt': {
    en: 'C3+4 gives no check. Your opponent has time for P1+1 because the Cannons are still on different files.',
    vi: 'P3.4 không chiếu. Hai Pháo vẫn khác lộ nên đối phương có thời gian đi B1.1.',
  },
  'i05l1-05.x': {
    en: 'C3=4 gives mate with the rear Cannon checking over the front one. The Cannon covers the file and a sideways step would face your General.',
    vi: 'P3-4 chiếu bí bằng Pháo sau, dùng Pháo trước làm ngòi. Pháo khống chế đường dọc và nếu đi ngang thì Tướng sẽ đối mặt với Tướng bạn.',
  },
  'i05l1-06.tempt': {
    en: 'R3+6 checks, but the General escapes with K6+1.',
    vi: 'X3.6 chiếu nhưng Tướng thoát bằng Tg6.1.',
  },
  'i05l1-06.x': {
    en: 'After R3=4 and the reply K6=5, C9=5 gives mate with the rear Cannon checking over the front one. The Cannon covers the file, the Chariot guards one side and an Advisor blocks the other.',
    vi: 'Sau X3-4 và nước đáp Tg6-5, P9-5 chiếu bí bằng Pháo sau, dùng Pháo trước làm ngòi. Pháo giữ đường dọc, Xe khóa một bên và Sĩ chắn bên kia.',
  },
  'i05l1-07.tempt': {
    en: 'C9=5 checks, but the General escapes with K5=4.',
    vi: 'P9-5 chiếu nhưng Tướng thoát bằng Tg5-4.',
  },
  'i05l1-07.x': {
    en: 'After R3+6 and the reply K5+1, C9+5 gives mate with the rear Cannon checking over the front one. The Cannon covers both sides, the Chariot guards the back rank and an Elephant blocks the way forward.',
    vi: 'Sau X3.6 và nước đáp Tg5.1, P9.5 chiếu bí bằng Pháo sau, dùng Pháo trước làm ngòi. Pháo khóa hai bên, Xe giữ hàng cuối và Tượng chắn đường tiến.',
  },
  'i05l1-08.check': {
    en: 'C2+6 checks, but the General escapes with K4-1.',
    vi: 'P2.6 chiếu nhưng Tướng thoát bằng Tg4/1.',
  },
  'i05l1-08.ok': {
    en: 'C2=6 gives mate with the rear Cannon checking over the front one. The Cannon covers the file and an Advisor blocks the side exit.',
    vi: 'P2-6 chiếu bí bằng Pháo sau, dùng Pháo trước làm ngòi. Pháo giữ đường dọc, còn Sĩ chắn lối thoát sang ngang.',
  },
  'i05l1-09.tempt': {
    en: 'C8=6 checks, but the General escapes with K4=5.',
    vi: 'P8-6 chiếu nhưng Tướng thoát bằng Tg4-5.',
  },
  'i05l1-09.x': {
    en: 'After K6=5 and the reply K4+1, C8=6 gives mate with the rear Cannon checking over the front one. The Cannon covers the file and a sideways step would face your General.',
    vi: 'Sau Tg6-5 và nước đáp Tg4.1, P8-6 chiếu bí bằng Pháo sau, dùng Pháo trước làm ngòi. Pháo khống chế đường dọc và nếu đi ngang thì Tướng sẽ đối mặt với Tướng bạn.',
  },
  'i05l1.title': {
    en: 'Double Cannon',
    vi: 'Trùng pháo',
  },
  'i05l2-01.text': {
    en: 'In a Smothered General mate, the General’s own pieces trap it. Here two Advisors and a Chariot fill every exit. The red Cannon checks over one of those Advisors.',
    vi: 'Trong thế Muộn cung, chính quân nhà vây kín Tướng. Ở đây hai Sĩ và một Xe chặn hết lối thoát. Pháo đỏ dùng một trong hai Sĩ làm ngòi để chiếu bí.',
  },
  'i05l2-02.x': {
    en: 'C2+6 gives mate with the Cannon checking over the enemy Advisor. The General is boxed in by two Advisors and a Horse.',
    vi: 'P2.6 dùng Sĩ đối phương làm ngòi cho Pháo chiếu bí. Tướng bị hai Sĩ và một Mã của mình vây kín.',
  },
  'i05l2-03.x': {
    en: 'C8+6 gives mate with the Cannon checking over the enemy Advisor. The General is boxed in by two Advisors and a Chariot.',
    vi: 'P8.6 dùng Sĩ đối phương làm ngòi cho Pháo chiếu bí. Tướng bị hai Sĩ và một Xe của mình vây kín.',
  },
  'i05l2-04.tempt': {
    en: 'R8=6 checks, but A5-4 takes your Chariot and you lose material.',
    vi: 'X8-6 chiếu nhưng S5/4 bắt Xe khiến bạn thiệt quân.',
  },
  'i05l2-04.x': {
    en: 'C1+5 gives mate with the Cannon checking over the enemy Advisor. The General is boxed in by two Advisors and a Horse.',
    vi: 'P1.5 dùng Sĩ đối phương làm ngòi cho Pháo chiếu bí. Tướng bị hai Sĩ và một Mã của mình vây kín.',
  },
  'i05l2-05.tempt': {
    en: 'After C8=5, H5+6 moves the Horse away and removes the screen.',
    vi: 'Sau P8-5, M5.6 đưa Mã đi, rút ngòi Pháo.',
  },
  'i05l2-05.x': {
    en: 'After K4=5 and the reply P3+1, C8+5 gives mate with the Cannon checking over the enemy Advisor. The General is boxed in by two Advisors and a Horse.',
    vi: 'Sau Tg4-5 và nước đáp B3.1, P8.5 dùng Sĩ đối phương làm ngòi cho Pháo chiếu bí. Tướng bị hai Sĩ và một Mã của mình vây kín.',
  },
  'i05l2-06.tempt': {
    en: 'After C2+3, E5-7 blocks the check with a second piece on the line.',
    vi: 'Sau P2.3, T5/7 thêm quân thứ hai vào đường chiếu để đỡ.',
  },
  'i05l2-06.x': {
    en: 'After C9=5 and the reply P1=2, C2+3 gives mate with the Cannon checking over the enemy Advisor. The General is boxed in by two Advisors and a Chariot.',
    vi: 'Sau P9-5 và nước đáp B1-2, P2.3 dùng Sĩ đối phương làm ngòi cho Pháo chiếu bí. Tướng bị hai Sĩ và một Xe của mình vây kín.',
  },
  'i05l2-07.tempt': {
    en: 'C8=5 checks, but E3-5 takes your Cannon.',
    vi: 'P8-5 chiếu nhưng T3/5 bắt Pháo của bạn.',
  },
  'i05l2-07.x': {
    en: 'C8+2 gives mate with the Cannon checking over the enemy Advisor. The General is boxed in by two Advisors and a Chariot.',
    vi: 'P8.2 dùng Sĩ đối phương làm ngòi cho Pháo chiếu bí. Tướng bị hai Sĩ và một Xe của mình vây kín.',
  },
  'i05l2-08.tempt': {
    en: 'Play C1+5 too soon and H5-7 blocks the check with a second piece on the line.',
    vi: 'Nếu đi P1.5 quá sớm, đối phương có thể đỡ bằng M5/7, thêm một quân vào đường chiếu.',
  },
  'i05l2-08.x': {
    en: 'After R7=5 and the reply R4=3, C1+5 gives mate with the Cannon checking over the enemy Advisor. The General is boxed in by two Advisors and a Horse.',
    vi: 'Sau X7-5 và nước đáp X4-3, P1.5 dùng Sĩ đối phương làm ngòi cho Pháo chiếu bí. Tướng bị hai Sĩ và một Mã của mình vây kín.',
  },
  'i05l2.title': {
    en: 'Smothered General',
    vi: 'Muộn cung',
  },
  'i05l3-01.text': {
    en: 'In Horse behind Cannon, the Horse stands between the Cannon and the General. Here the Cannon checks over the Horse and covers both points along the file. The Horse guards the side exit.',
    vi: 'Trong thế Mã hậu pháo, Mã đứng giữa Pháo và Tướng. Ở đây Pháo chiếu qua Mã và khống chế cả hai điểm trên đường dọc. Mã khóa lối thoát sang ngang.',
  },
  'i05l3-02.x': {
    en: 'C2+3 gives mate with the Cannon checking over your Horse. The Cannon and Horse cover every exit except the one blocked by an Elephant.',
    vi: 'P2.3 dùng Mã của bạn làm ngòi cho Pháo chiếu bí. Pháo và Mã khống chế mọi lối thoát trừ điểm có Tượng chắn.',
  },
  'i05l3-03.x': {
    en: 'C2+2 gives mate with the Cannon checking over your Horse. The Cannon and Horse cover every exit.',
    vi: 'P2.2 dùng Mã của bạn làm ngòi cho Pháo chiếu bí. Pháo và Mã khống chế mọi lối thoát.',
  },
  'i05l3-04.tempt': {
    en: 'C4+2 gives no check, so the General can escape with K6=5.',
    vi: 'P4.2 không chiếu nên Tướng có thể thoát bằng Tg6-5.',
  },
  'i05l3-04.x': {
    en: 'H5+4 moves your Horse between the Cannon and the enemy General for mate. Here the Horse only serves as a screen and guards no exit. The Cannon covers the points in front of and behind the General on the file, and a sideways step would leave the two Generals facing each other.',
    vi: 'M5.4 đưa Mã vào giữa Pháo và Tướng đối phương để chiếu bí. Ở đây Mã chỉ làm ngòi, không khóa lối thoát nào. Pháo khống chế hai điểm trước và sau Tướng trên đường dọc, còn nếu Tướng đi ngang thì hai Tướng sẽ đối mặt.',
  },
  'i05l3-05.tempt': {
    en: 'C2=5 checks, but P5+1 takes your Cannon with the Soldier.',
    vi: 'P2-5 chiếu nhưng B5.1 dùng Tốt bắt Pháo của bạn.',
  },
  'i05l3-05.x': {
    en: 'After H1-3 and the reply K5+1, C2+4 gives mate with the Cannon checking over your Horse. The Cannon and Horse cover every exit.',
    vi: 'Sau M1/3 và nước đáp Tg5.1, P2.4 dùng Mã của bạn làm ngòi cho Pháo chiếu bí. Pháo và Mã khống chế mọi lối thoát.',
  },
  'i05l3-06.tempt': {
    en: 'C5=6 gives no check. E1-3 takes your Horse before it can become the screen.',
    vi: 'P5-6 không chiếu. T1/3 bắt Mã của bạn trước khi Mã kịp làm ngòi.',
  },
  'i05l3-06.x': {
    en: 'After H7-6 and the reply K5=4, C5=6 gives mate with the Cannon checking over your Horse. The Cannon and Horse cover every exit.',
    vi: 'Sau M7/6 và nước đáp Tg5-4, P5-6 dùng Mã của bạn làm ngòi cho Pháo chiếu bí. Pháo và Mã khống chế mọi lối thoát.',
  },
  'i05l3-07.tempt': {
    en: 'H5+3 checks, but the General escapes with K5=6.',
    vi: 'M5.3 chiếu nhưng Tướng thoát bằng Tg5-6.',
  },
  'i05l3-07.x': {
    en: 'C7=5 gives mate with the Cannon checking over your Horse. The Cannon and Horse cover every exit.',
    vi: 'P7-5 dùng Mã của bạn làm ngòi cho Pháo chiếu bí. Pháo và Mã khống chế mọi lối thoát.',
  },
  'i05l3-08.tempt': {
    en: 'H8-7 checks, but the General escapes with K4+1.',
    vi: 'M8/7 chiếu nhưng Tướng thoát bằng Tg4.1.',
  },
  'i05l3-08.x': {
    en: 'After C4=9 and the reply H5+7, C9+2 gives mate with the Cannon checking over your Horse. The Cannon and Horse cover every exit except the one blocked by an Advisor.',
    vi: 'Sau P4-9 và nước đáp M5.7, P9.2 dùng Mã của bạn làm ngòi cho Pháo chiếu bí. Pháo và Mã khống chế mọi lối thoát trừ điểm có Sĩ chắn.',
  },
  'i05l3.title': {
    en: 'Horse behind Cannon',
    vi: 'Mã hậu pháo',
  },
  'i05l4-01.text': {
    en: 'You play Black. Red threatens C9+6, bringing the rear Cannon to the back rank behind the other Cannon for a Double Cannon mate. Play C2=1 now to move your Cannon one point sideways and block that file, or step your General to the side.',
    vi: 'Bạn cầm Đen. Đỏ dọa đi P9.6, đưa Pháo sau lên hàng cuối, đứng sau Pháo kia để chiếu bí bằng Trùng pháo. Hãy đi P2-1 ngay để dịch Pháo sang ngang một điểm chặn đường dọc đó, hoặc đưa Tướng sang bên.',
  },
  'i05l4-02.text': {
    en: 'Red’s Cannon checks over your Advisor. A5-6 moves it back beside your General but makes it a screen for the other Cannon, so C3+8 is mate. Before you reply, ask which piece could become a screen next. Blocking with R4=5 is safe here.',
    vi: 'Pháo đỏ dùng Sĩ của bạn làm ngòi để chiếu. S5/6 lui Sĩ về cạnh Tướng để đỡ chiếu nhưng lại làm ngòi cho Pháo kia, nên P3.8 chiếu bí. Trước khi đỡ, hãy xem quân nào có thể thành ngòi tiếp theo. Ở đây dùng Xe chặn bằng X4-5 là an toàn.',
  },
  'i05l4-03.x': {
    en: 'Red threatens mate with C8+7. K6=5 moves your General to the central file so it can retreat when the check comes.',
    vi: 'Đỏ dọa chiếu bí bằng P8.7. Tg6-5 đưa Tướng bạn vào lộ giữa để có thể lui khi bị chiếu.',
  },
  'i05l4-04.x': {
    en: 'Red threatens C7+2 for mate. A5+6 moves your Advisor out of the way so your General can step forward.',
    vi: 'Đỏ dọa đi P7.2 chiếu bí. S5.6 đưa Sĩ ra khỏi đường đi để Tướng bạn có thể tiến lên.',
  },
  'i05l4-05.tempt': {
    en: 'A6-5 allows immediate mate with C1+3.',
    vi: 'S6/5 để đối phương chiếu bí ngay bằng P1.3.',
  },
  'i05l4-05.x': {
    en: 'Red threatens mate with C1+3. H6-7 puts your Horse in position to take the Cannon when it arrives.',
    vi: 'Đỏ dọa chiếu bí bằng P1.3. M6/7 đưa Mã đến vị trí có thể bắt Pháo khi Pháo đến chiếu.',
  },
  'i05l4-06.ok': {
    en: '+R=5 takes the checking Cannon with your front Chariot.',
    vi: 'Xt-5 dùng Xe trước bắt Pháo đang chiếu.',
  },
  'i05l4-06.other': {
    en: '-R=5 leaves your rear Chariot on the Cannon’s line. C5+4 takes it over the Horse, so you lose material.',
    vi: 'Xs-5 đặt Xe sau trên đường Pháo. P5.4 dùng Mã làm ngòi bắt Xe khiến bạn thiệt quân.',
  },
  'i05l4-06.screen': {
    en: 'E3+5 blocks the check for now. H5+4 moves the Horse away, leaving your Elephant as the Cannon’s screen for mate.',
    vi: 'T3.5 chỉ tạm đỡ được nước chiếu. M5.4 đưa Mã đi, để lại Tượng của bạn làm ngòi cho Pháo chiếu bí.',
  },
  'i05l4-07.tempt': {
    en: 'A5-6 prevents immediate mate, but after C8+7 you lose material.',
    vi: 'S5/6 tránh được nước chiếu bí trước mắt nhưng sau P8.7 bạn bị thiệt quân.',
  },
  'i05l4-08.tempt': {
    en: 'After H2+1, your opponent can force mate starting with C4=7.',
    vi: 'Sau M2.1, đối phương có thể ép chiếu bí bắt đầu bằng P4-7.',
  },
  'i05l4-09.tempt': {
    en: 'C1=6 gives check, but Red’s Soldier takes your Cannon with P4+1. You lose material.',
    vi: 'P1-6 chiếu nhưng Tốt đỏ bắt Pháo của bạn bằng B4.1. Bạn bị thiệt quân.',
  },
  'i05l4-10.tempt': {
    en: 'After -P=5, A4+5 adds a second piece between the Cannon and the General, stopping the check.',
    vi: 'Sau Bs-5, S4.5 thêm quân thứ hai vào giữa Pháo và Tướng để đỡ chiếu.',
  },
  'i05l4-10.x': {
    en: 'After C1-1 and the reply P8+1, C1=5 gives mate with the rear Cannon checking over the front one. The Soldier guards the point in front and one side, while an Advisor blocks the other side.',
    vi: 'Sau P1/1 và nước đáp B8.1, P1-5 chiếu bí bằng Pháo sau, dùng Pháo trước làm ngòi. Tốt giữ điểm phía trước và một bên, còn Sĩ chắn bên kia.',
  },
  'i05l4.title': {
    en: 'Defending against Cannon mates',
    vi: 'Phòng thủ trước các thế chiếu bí bằng Pháo',
  },
  // ---------- end i05 ----------

  // ---------- i06 (S3.6.b) ----------
  'i06-c01.b6c8': {
    en: 'H8+7 gives check, but the General escapes with K5=6.',
    vi: 'M8.7 chiếu, nhưng Tướng đối phương thoát bằng Tg5-6.',
  },
  'i06-c01.e1f1': {
    en: 'K5=4 threatens mate with H8+7, but C8=6 blocks your General’s file and gives the enemy General an exit.',
    vi: 'Tg5-4 dọa chiếu bí bằng M8.7, nhưng P8-6 chắn lộ của Tướng bạn, mở lối thoát cho Tướng đối phương.',
  },
  'i06-c01.g8e8': {
    en: 'R3=5 gives check, but A4+5 takes your Chariot.',
    vi: 'X3-5 chiếu, nhưng đối phương bắt Xe của bạn bằng S4.5.',
  },
  'i06-c01.ok': {
    en: 'The quiet R3=4 closes the last exit. Whatever your opponent plays, even P7+1, H8+7 mates.',
    vi: 'Nước êm X3-4 khóa lối thoát cuối cùng. Dù đối phương đáp thế nào, kể cả B7.1, M8.7 vẫn chiếu bí.',
  },
  'i06-c02.tempt': {
    en: 'H8+6 gives check, but the General escapes with K5=4.',
    vi: 'M8.6 chiếu, nhưng Tướng đối phương thoát bằng Tg5-4.',
  },
  'i06-c02.x': {
    en: 'After H8+7 and the reply K5=4, your Chariot mates with R1=6. Your Horse covers the only side exit while your Chariot controls the file.',
    vi: 'Sau M8.7, nếu đối phương đáp Tg5-4 thì Xe chiếu bí bằng X1-6. Mã khóa lối ngang duy nhất, còn Xe khống chế đường dọc.',
  },
  'i06-c03.tempt': {
    en: 'After R4+8, your opponent gives mate at once with H4+3.',
    vi: 'Sau X4.8, đối phương chiếu bí ngay bằng M4.3.',
  },
  'i06-c04.tempt': {
    en: 'R7+3 checks, but R1=3 takes your Chariot along the rank. You can win the Chariot back, but you lose the mate in two.',
    vi: 'X7.3 chiếu, nhưng Xe đối phương đi ngang X1-3 bắt Xe của bạn. Bạn có thể bắt lại Xe nhưng không còn cách chiếu bí trong hai nước.',
  },
  'i06-c04.x': {
    en: 'R3+1 checks. After K5-1, your other Chariot mates along the back rank with R7+4. After K5+1, it mates with R7+2. Your first Chariot keeps the General from returning to the middle rank of the palace.',
    vi: 'X3.1 chiếu. Nếu Tướng lùi Tg5/1, Xe kia chiếu bí trên hàng cuối bằng X7.4. Nếu Tướng tiến Tg5.1, Xe kia chiếu bí bằng X7.2. Xe thứ nhất không cho Tướng trở về chỗ cũ.',
  },
  'i06-c05.tempt': {
    en: 'After K5=4, your opponent gives mate at once with R2+1.',
    vi: 'Sau Tg5-4, đối phương chiếu bí ngay bằng X2.1.',
  },
  'i06-c06.b6b1': {
    en: 'R8-5 blocks, but R1=2 takes your Chariot with check.',
    vi: 'X8/5 chặn được đường chiếu, nhưng X1-2 bắt Xe của bạn và chiếu tiếp.',
  },
  'i06-c06.f1f0': {
    en: 'After K4-1, your opponent gives mate at once with R3=4.',
    vi: 'Sau Tg4/1, đối phương chiếu bí ngay bằng X3-4.',
  },
  'i06-c06.ok': {
    en: 'A6+5 blocks the Chariot’s check with a protected Advisor. After R1=5, your General can take the Chariot with K4=5.',
    vi: 'S6.5 đưa Sĩ có quân bảo vệ vào chắn đường chiếu của Xe. Sau X1-5, Tướng bạn bắt Xe bằng Tg4-5.',
  },
  'i06-c07.tempt': {
    en: 'H6+5 gives check, but the General escapes with K4=5.',
    vi: 'M6.5 chiếu, nhưng Tướng đối phương thoát bằng Tg4-5.',
  },
  'i06-c07.x': {
    en: 'After H6+7 and the reply K4=5, your Chariot mates with R1=5. Your Horse covers one side and an enemy Chariot blocks the other.',
    vi: 'Sau M6.7, nếu đối phương đáp Tg4-5 thì Xe chiếu bí bằng X1-5. Mã khóa một bên, Xe đối phương chắn bên kia.',
  },
  'i06-c08.tempt': {
    en: 'H2-3 gives check, but the General escapes with K5-1.',
    vi: 'M2/3 chiếu, nhưng Tướng đối phương thoát bằng Tg5/1.',
  },
  'i06-c08.x': {
    en: 'H2-4 uncovers your Chariot’s check across the rank and gives mate. Your Horse covers the retreat and an enemy Elephant blocks the way forward.',
    vi: 'M2/4 mở đường cho Xe chiếu ngang, tạo thế chiếu bí. Mã khóa đường lùi và Tượng đối phương chắn lối tiến.',
  },
  'i06-c09.tempt': {
    en: 'R4=5 attacks the Horse, but it moves away with H5+4 and gives mate.',
    vi: 'X4-5 đuổi Mã, nhưng Mã vừa thoát vừa chiếu bí bằng M5.4.',
  },
  'i06-c10.tempt': {
    en: 'R5+4 gives check, but the General escapes with K4+1.',
    vi: 'X5.4 chiếu, nhưng Tướng đối phương thoát bằng Tg4.1.',
  },
  'i06-c10.x': {
    en: 'R5=6 checks and opens the central file for your General. After R1=4 blocks, R6+2 mates along the file. A sideways step would face your General.',
    vi: 'X5-6 vừa chiếu vừa mở lộ giữa cho Tướng bạn. Sau khi đối phương chặn bằng X1-4, X6.2 chiếu bí theo đường dọc. Đi ngang thì hai Tướng sẽ đối mặt.',
  },
  'i06-c11.tempt': {
    en: 'After R6=8, your opponent gives mate at once with R5=6.',
    vi: 'Sau X6-8, đối phương chiếu bí ngay bằng X5-6.',
  },
  'i06-c12.e8d8': {
    en: 'After K5=4, your opponent gives mate at once with R6+1.',
    vi: 'Sau Tg5-4, đối phương chiếu bí ngay bằng X6.1.',
  },
  'i06-c12.e8e9': {
    en: 'After K5-1 your General escapes the check, but R6=4 takes your Chariot.',
    vi: 'Tg5/1 giúp Tướng thoát chiếu nhưng X6-4 bắt mất Xe của bạn.',
  },
  'i06-c12.e8f8': {
    en: 'After K5=6, your opponent gives mate at once with R6=4.',
    vi: 'Sau Tg5-6, đối phương chiếu bí ngay bằng X6-4.',
  },
  'i06-c12.ok': {
    en: 'R6-1 brings your Chariot back to block the Horse’s leg, ending the check.',
    vi: 'X6/1 kéo Xe về cản chân Mã, giải được nước chiếu.',
  },
  'i06-c13.tempt': {
    en: 'After K5+1, R2+7 checks. If you play K5-1, H8+7 mates.',
    vi: 'Sau Tg5.1, đối phương chiếu X2.7. Nếu bạn đi Tg5/1, đối phương chiếu bí bằng M8.7.',
  },
  'i06-c14.tempt': {
    en: 'After K4+1, R3=6 checks. If you play R7=4, R6+1 mates.',
    vi: 'Sau Tg4.1, đối phương chiếu X3-6. Nếu bạn đi X7-4, đối phương chiếu bí bằng X6.1.',
  },
  'i06-c15.tempt': {
    en: 'After R9=6, R4=6 checks. If you play R6=4, R6+5 mates.',
    vi: 'Sau X9-6, đối phương chiếu X4-6. Nếu bạn đi X6-4, đối phương chiếu bí bằng X6.5.',
  },
  'i06-c16.tempt': {
    en: 'After K4=5, H8-7 checks. If you play E5-3, R9=7 mates.',
    vi: 'Sau Tg4-5, đối phương chiếu M8/7. Nếu bạn đi T5/3, đối phương chiếu bí bằng X9-7.',
  },
  'i06-p01.tempt': {
    en: 'R8=4 gives check, but R9=6 takes your Chariot.',
    vi: 'X8-4 chiếu, nhưng đối phương bắt Xe của bạn bằng X9-6.',
  },
  'i06-p01.x': {
    en: 'R8=1 takes the enemy Chariot. After P1=2, R1=4 mates along the file. Your General bars the only sideways step onto the central file.',
    vi: 'X8-1 bắt Xe đối phương. Sau B1-2, X1-4 chiếu bí theo đường dọc. Tướng bạn khóa lối ngang duy nhất dẫn vào lộ giữa.',
  },
  'i06-p02.tempt': {
    en: 'R8+3 gives check, but the General escapes with K4+1.',
    vi: 'X8.3 chiếu, nhưng Tướng đối phương thoát bằng Tg4.1.',
  },
  'i06-p02.x': {
    en: 'R8=6 checks. After the block R8=4, R6+1 gives mate along the file. Your General keeps the enemy General off the central file.',
    vi: 'X8-6 chiếu. Sau khi đối phương đưa Xe ra chắn bằng X8-4, X6.1 chiếu bí theo đường dọc. Tướng bạn khóa lối sang lộ giữa.',
  },
  'i06.desc': {
    en: 'Learn four ways to give mate. Stop each attack one move early without losing material.',
    vi: 'Học bốn cách chiếu bí. Hãy ngăn từng đòn tấn công trước một nước mà không bị thiệt quân.',
  },
  'i06.fb.general.error': {
    en: 'Look again at the file. Would any piece still stand between the two Generals?',
    vi: 'Hãy nhìn lại đường dọc đó. Liệu còn quân nào đứng giữa hai Tướng không?',
  },
  'i06.fb.general.key': {
    en: 'A step onto that file would leave the two Generals facing each other.',
    vi: 'Nếu bước vào đường dọc đó thì hai Tướng sẽ đối mặt.',
  },
  'i06.fb.general.purpose': {
    en: 'Your General cuts off an escape along an open file.',
    vi: 'Tướng của bạn khóa một lối thoát nhờ đường dọc trống.',
  },
  'i06.fb.pair.error': {
    en: 'A check can leave an escape. Look at the next rank and the next file too.',
    vi: 'Một nước chiếu vẫn có thể để hở lối thoát. Hãy xét cả hàng ngang và đường dọc kế bên.',
  },
  'i06.fb.pair.key': {
    en: 'The General cannot step off the line of check, and no piece can block the check.',
    vi: 'Tướng không thể bước ra khỏi đường chiếu, cũng không có quân nào chặn được nước chiếu.',
  },
  'i06.fb.pair.purpose': {
    en: 'One Chariot checks. The other cuts off an escape.',
    vi: 'Một Xe chiếu. Xe kia khóa một lối thoát.',
  },
  'i06.fb.stop.error': {
    en: 'After your move, can your opponent still give mate or win material?',
    vi: 'Sau nước đi của bạn, đối phương còn có thể chiếu bí hoặc thắng quân không?',
  },
  'i06.fb.stop.key': {
    en: 'Your opponent cannot force mate within two moves, and you suffer no immediate loss of material.',
    vi: 'Đối phương không thể ép chiếu bí trong hai nước tới. Bạn cũng không bị thiệt quân ngay sau nước này.',
  },
  'i06.fb.stop.purpose': {
    en: 'You prevent the threatened mate.',
    vi: 'Bạn hóa giải được đòn dọa chiếu bí.',
  },
  'i06.fb.team.error': {
    en: 'Look at both pieces. Which one can check, and where can the General go next?',
    vi: 'Hãy xét cả hai quân. Quân nào có thể chiếu và sau đó Tướng có thể đi đâu?',
  },
  'i06.fb.team.key': {
    en: 'The General has no escape. Your opponent cannot take the piece giving check.',
    vi: 'Tướng không còn lối thoát. Đối phương không thể bắt quân đang chiếu.',
  },
  'i06.fb.team.purpose': {
    en: 'Your Chariot and Horse work together to trap the General.',
    vi: 'Xe và Mã của bạn phối hợp vây Tướng.',
  },
  'i06.fb.trough.error': {
    en: 'Check the Horse’s leg and each escape point before you count on mate.',
    vi: 'Trước khi kết luận là chiếu bí, hãy xem chân Mã và từng lối thoát của Tướng.',
  },
  'i06.fb.trough.key': {
    en: 'Your opponent cannot block the Horse’s leg or move the General to safety.',
    vi: 'Đối phương không thể cản chân Mã hay đưa Tướng đến chỗ an toàn.',
  },
  'i06.fb.trough.purpose': {
    en: 'Your Horse checks from beside the palace. Its leg is clear.',
    vi: 'Mã của bạn chiếu từ bên cạnh cung. Chân Mã không bị cản.',
  },
  'i06.h.general': {
    en: 'Which step would leave the two Generals facing each other on an open file?',
    vi: 'Bước đi nào sẽ khiến hai Tướng đối mặt trên một đường dọc trống?',
  },
  'i06.h.pair': {
    en: 'If one Chariot checks, which escape can the other cut off?',
    vi: 'Nếu một Xe chiếu, Xe kia có thể khóa lối thoát nào?',
  },
  'i06.h.quiet': {
    en: 'Can you set up mate without giving check or taking a piece?',
    vi: 'Bạn có thể chuẩn bị đòn chiếu bí mà không chiếu hay bắt quân không?',
  },
  'i06.h.team': {
    en: 'Which points does the Horse cover? Now look along the Chariot’s lines.',
    vi: 'Mã khống chế những điểm nào? Hãy nhìn tiếp các đường ngang và dọc của Xe.',
  },
  'i06.p.answer': {
    en: 'You are in check. Find a safe reply.',
    vi: 'Bạn đang bị chiếu. Hãy tìm cách đỡ an toàn.',
  },
  'i06.p.chariot.mate2': {
    en: 'Find a way for your Chariot to give mate in two moves.',
    vi: 'Tìm cách dùng Xe chiếu bí trong hai nước.',
  },
  'i06.p.general.mate1': {
    en: 'Mate in one move with help from your General.',
    vi: 'Chiếu bí trong một nước với sự hỗ trợ của Tướng bạn.',
  },
  'i06.p.general.mate2': {
    en: 'Mate in two moves with help from your General.',
    vi: 'Chiếu bí trong hai nước với sự hỗ trợ của Tướng bạn.',
  },
  'i06.p.pair.mate2': {
    en: 'Use your two Chariots to mate in two moves.',
    vi: 'Dùng hai Xe để chiếu bí trong hai nước.',
  },
  'i06.p.side.mate1': {
    en: 'Mate in one move. The Horse will check from beside the palace.',
    vi: 'Hãy chiếu bí trong một nước. Mã sẽ chiếu từ bên cạnh cung.',
  },
  'i06.p.stop.general': {
    en: 'The enemy General cuts off an escape. Stop the mate one move early.',
    vi: 'Tướng đối phương khóa một lối thoát. Hãy ngăn chiếu bí trước một nước.',
  },
  'i06.p.stop.pair': {
    en: 'Your opponent threatens mate with two Chariots. Stop it one move early.',
    vi: 'Đối phương dọa chiếu bí bằng hai Xe. Hãy ngăn trước một nước.',
  },
  'i06.p.stop.team': {
    en: 'Your opponent threatens mate with a Chariot and a Horse. Stop it one move early.',
    vi: 'Đối phương dọa chiếu bí bằng thế Xe Mã phối hợp. Hãy ngăn trước một nước.',
  },
  'i06.p.stop.trough': {
    en: 'Your opponent threatens mate with the Trough Horse pattern. Stop it one move early.',
    vi: 'Đối phương dọa chiếu bí bằng thế Ngọa tào mã. Hãy ngăn trước một nước.',
  },
  'i06.p.team.mate1': {
    en: 'Use your Chariot and Horse together to mate in one move.',
    vi: 'Phối hợp Xe và Mã để chiếu bí trong một nước.',
  },
  'i06.p.team.mate2': {
    en: 'Use your Chariot and Horse together to mate in two moves.',
    vi: 'Phối hợp Xe và Mã để chiếu bí trong hai nước.',
  },
  'i06.p.trough.mate1': {
    en: 'Use the Trough Horse pattern to mate in one move.',
    vi: 'Dùng thế Ngọa tào mã để chiếu bí trong một nước.',
  },
  'i06.p.trough.mate2': {
    en: 'Use the Trough Horse pattern to mate in two moves.',
    vi: 'Dùng thế Ngọa tào mã để chiếu bí trong hai nước.',
  },
  'i06.r.back': {
    en: 'This move still allows the check. When it comes, the piece you just moved can block it.',
    vi: 'Đối phương vẫn có thể chiếu. Khi đó, chính quân bạn vừa đi có thể vào chắn đường chiếu.',
  },
  'i06.r.exchange': {
    en: 'You take an attacker. Your opponent recaptures on the same point for an even exchange.',
    vi: 'Bạn bắt một quân tấn công. Đối phương bắt lại ngay tại đó, hai bên đổi ngang.',
  },
  'i06.r.file': {
    en: 'Your General can now step onto the opposing General’s file. Your piece will stand between them.',
    vi: 'Giờ Tướng bạn có thể bước sang lộ của Tướng đối phương. Khi đó, quân bạn sẽ chắn giữa hai Tướng.',
  },
  'i06.r.leg': {
    en: 'Your piece blocks the Horse’s leg, so the Horse cannot give the threatened check.',
    vi: 'Quân của bạn cản chân Mã nên Mã không thể chiếu như dự tính.',
  },
  'i06.r.loses': {
    en: 'Your opponent can win material after this move.',
    vi: 'Đi nước này, bạn sẽ bị thiệt quân nếu đối phương tận dụng cơ hội.',
  },
  'i06.r.step': {
    en: 'Moving your General helps here. When the check comes, your General still has a way out.',
    vi: 'Ở thế này, đi Tướng là cách đỡ tốt. Khi đối phương chiếu, Tướng bạn vẫn còn đường thoát.',
  },
  'i06.r.trade': {
    en: 'You take the attacking Chariot. Your opponent takes one of yours elsewhere, so the trade is even.',
    vi: 'Bạn bắt Xe đang tấn công. Đối phương bắt một Xe của bạn ở chỗ khác, hai bên đổi ngang.',
  },
  'i06.title': {
    en: 'Horse and Chariot mates and how to stop them',
    vi: 'Các thế chiếu bí bằng Mã, Xe và cách hóa giải',
  },
  'i06l1-01.text': {
    en: 'In this Trough Horse mate, your Horse checks from beside the palace, one rank in front of the back rank. Its leg, the point next to it towards the palace, must be clear for the check. Your Soldier covers the forward step and one side. On the other side the Generals would face each other.',
    vi: 'Trong thế Ngọa tào mã này, Mã của bạn chiếu từ bên cạnh cung, cách hàng cuối một hàng. Chân Mã là điểm sát Mã về phía cung. Điểm đó phải trống thì Mã mới chiếu được. Tốt khóa lối tiến và một bên. Nếu sang bên kia thì hai Tướng sẽ đối mặt.',
  },
  'i06l1-02.text': {
    en: 'Check at once with H9+7 and the General escapes with K5=6. A quiet move works here only if no reply can prevent mate. Play R3=4 first. Your Chariot gives no check and takes nothing, but closes the only open exit. Black’s Advisors block the other two. Whatever Black plays, even E5+7, H9+7 gives mate.',
    vi: 'Nếu chiếu ngay bằng M9.7, Tướng sẽ thoát bằng Tg5-6. Ở đây, nước êm chỉ hiệu quả khi đối phương hết cách đỡ đòn chiếu bí. Hãy đi X3-4 trước. Xe không chiếu, không bắt quân nhưng khóa lối thoát duy nhất còn trống. Hai Sĩ đen chắn hai lối còn lại. Dù Đen đáp thế nào, kể cả T5.7, M9.7 vẫn chiếu bí.',
  },
  'i06l1-03.x': {
    en: 'H4+3 gives mate. Your Horse checks from beside the palace. Your Chariot covers the forward step and one side. On the other side the Generals would face each other.',
    vi: 'M4.3 chiếu bí. Mã chiếu từ bên cạnh cung. Xe khóa lối tiến và một bên. Nếu sang bên kia thì hai Tướng sẽ đối mặt.',
  },
  'i06l1-04.x': {
    en: 'R6=4 moves your Chariot off the Horse’s leg. The Horse gives discovered check, and it’s mate. Your Chariot covers the forward step and one side, your General the other.',
    vi: 'X6-4 dời Xe khỏi chân Mã. Mã chiếu mở, Tướng hết đường thoát vì Xe khóa lối tiến và một bên, còn Tướng bạn khóa bên kia.',
  },
  'i06l1-05.tempt': {
    en: 'P5=6 gives check, but the General escapes with K4=5.',
    vi: 'B5-6 chiếu, nhưng Tướng đối phương thoát bằng Tg4-5.',
  },
  'i06l1-05.x': {
    en: 'H8-7 mates from one rank lower than the Trough Horse point. Your Horse checks the General in the palace corner and your Soldier covers both exits.',
    vi: 'M8/7 chiếu bí từ vị trí thấp hơn điểm Ngọa tào mã một hàng. Mã chiếu Tướng ở góc cung, còn Tốt khóa cả hai lối thoát.',
  },
  'i06l1-06.tempt': {
    en: 'H1-3 gives no check. Your Chariot blocks the Horse’s leg and K5=4 lets the General escape.',
    vi: 'M1/3 không chiếu vì Xe bạn cản chân Mã. Tướng thoát bằng Tg5-4.',
  },
  'i06l1-06.x': {
    en: 'R4=6 clears the Horse’s leg and opens a file for your General. After P8=7, H1-3 mates. Your Chariot covers the forward step and one side, your General the other.',
    vi: 'X4-6 giải phóng chân Mã và mở đường dọc cho Tướng bạn. Sau B8-7, M1/3 chiếu bí. Xe khóa lối tiến và một bên, Tướng bạn khóa bên kia.',
  },
  'i06l1-07.a0c1': {
    en: 'H1-3 gives check, but the General escapes with K5=6.',
    vi: 'M1/3 chiếu, nhưng Tướng đối phương thoát bằng Tg5-6.',
  },
  'i06l1-07.f9e8': {
    en: 'A6+5 leaves your other Advisor blocking your General’s file. The enemy General can escape at once with K5=6.',
    vi: 'Sau S6.5, Sĩ kia vẫn chắn lộ của Tướng bạn. Tướng đối phương có thể thoát ngay bằng Tg5-6.',
  },
  'i06l1-07.f1f0': {
    en: 'R6+1 gives check, but K5=4 takes your Chariot.',
    vi: 'X6.1 chiếu, nhưng đối phương bắt Xe của bạn bằng Tg5-4.',
  },
  'i06l1-07.ok': {
    en: 'The quiet A4-5 opens your General’s file to close a side exit. H1-3 mates after every reply, including A4+5.',
    vi: 'Nước êm S4/5 mở lộ cho Tướng bạn khóa một lối ngang. M1/3 chiếu bí sau mọi nước đáp, kể cả S4.5.',
  },
  'i06l1-08.tempt': {
    en: 'H6+4 gives check, but the General escapes with K5=4.',
    vi: 'M6.4 chiếu, nhưng Tướng đối phương thoát bằng Tg5-4.',
  },
  'i06l1-08.x': {
    en: 'After H6+7 and the reply K5=4, your Chariot mates with R2=6. Your Horse covers the only side exit while your Chariot controls the file.',
    vi: 'Sau M6.7, nếu đối phương đáp Tg5-4 thì Xe chiếu bí bằng X2-6. Mã khóa lối ngang duy nhất, còn Xe khống chế đường dọc.',
  },
  'i06l1.title': {
    en: 'Trough Horse',
    vi: 'Ngọa tào mã',
  },
  'i06l2-01.text': {
    en: 'In this Two Chariots mate, one Chariot checks along the back rank and covers both sideways steps. The other Chariot covers the next rank, so the General cannot step forward.',
    vi: 'Trong thế Song xa này, một Xe chiếu dọc theo hàng cuối và khóa cả hai lối ngang. Xe kia khống chế hàng kế bên nên Tướng không thể tiến lên. Hai Xe phối hợp chiếu bí.',
  },
  'i06l2-02.x': {
    en: 'R3+3 forces K5-1 because your other Chariot already covers the forward step. R7+2 mates along the back rank while the first Chariot bars the way forward.',
    vi: 'X3.3 buộc Tướng đi Tg5/1 vì Xe kia đã khóa lối tiến. X7.2 chiếu bí trên hàng cuối, còn Xe thứ nhất chặn đường tiến của Tướng.',
  },
  'i06l2-03.x': {
    en: 'After R1+1 and the retreat K5-1, R2+3 mates along the back rank. Your first Chariot keeps the General from stepping forward again.',
    vi: 'Sau X1.1, nếu Tướng lùi Tg5/1 thì X2.3 chiếu bí trên hàng cuối. Xe thứ nhất không cho Tướng tiến trở lại.',
  },
  'i06l2-04.tempt': {
    en: '+R=3 wins the Horse, but after K5+1 you cannot mate on your next move.',
    vi: 'Xt-3 bắt được Mã, nhưng sau Tg5.1 bạn không thể chiếu bí ngay nước sau.',
  },
  'i06l2-04.x': {
    en: 'The rear Chariot quietly closes the forward exit with -R+1. After P3+1, the front Chariot gives mate along the back rank with +R=3.',
    vi: 'Xe sau đi nước êm Xs.1 để khóa lối tiến. Sau B3.1, Xe trước đi Xt-3 chiếu bí trên hàng cuối.',
  },
  'i06l2-05.tempt': {
    en: 'R9-1 gives check, but E3+1 takes your Chariot.',
    vi: 'X9/1 chiếu, nhưng đối phương bắt Xe của bạn bằng T3.1.',
  },
  'i06l2-05.x': {
    en: 'R9=4 cuts off one side. After P1+1, R7=5 gives mate along the central file. The checking Chariot covers the retreat and your General cuts off the other side.',
    vi: 'X9-4 khóa một lối ngang. Sau B1.1, X7-5 chiếu bí trên lộ giữa. Xe chiếu chặn đường lùi, còn Tướng bạn khóa lối ngang kia.',
  },
  'i06l2-06.f1d1': {
    en: 'R6=4 gives check, but K6+1 takes your Chariot.',
    vi: 'X6-4 chiếu, nhưng đối phương bắt Xe của bạn bằng Tg6.1.',
  },
  'i06l2-06.f1f2': {
    en: 'R6-1 pulls your Chariot off the rank next to the back rank. The enemy General can now escape with K6+1.',
    vi: 'X6/1 kéo Xe về, bỏ trống hàng sát hàng cuối của đối phương. Tướng đối phương có thể tiến Tg6.1 để thoát.',
  },
  'i06l2-06.i8d8': {
    en: 'R9=4 gives check, but the enemy Chariot blocks it with R7=6.',
    vi: 'X9-4 chiếu, nhưng Xe đối phương đi X7-6 chặn đường chiếu.',
  },
  'i06l2-06.ok': {
    en: 'The quiet R9+8 reaches the back rank. Your other Chariot covers the next rank. R9=6 mates after any reply, including K6=5.',
    vi: 'Nước êm X9.8 đưa Xe xuống hàng cuối. Xe kia giữ hàng kế bên. X9-6 chiếu bí sau mọi nước đáp, kể cả Tg6-5.',
  },
  'i06l2-07.tempt': {
    en: 'R8+4 gives check, but the General escapes with K5+1.',
    vi: 'X8.4 chiếu, nhưng Tướng đối phương thoát bằng Tg5.1.',
  },
  'i06l2-07.x': {
    en: 'After R6=5 and the reply K5=4, your Chariot mates with R8=6. Your first Chariot cuts off the side exit and an enemy Advisor blocks the retreat.',
    vi: 'Sau X6-5, nếu đối phương đáp Tg5-4 thì Xe chiếu bí bằng X8-6. Xe thứ nhất khóa lối ngang, Sĩ đối phương chắn đường lùi.',
  },
  'i06l2.title': {
    en: 'Two Chariots',
    vi: 'Song xa',
  },
  'i06l3-01.text': {
    en: 'In this Chariot and Horse mate, the Chariot checks along a file. The General cannot go forward or back. Your Horse covers the only sideways exit. In other positions the Horse can give the final check.',
    vi: 'Trong thế Xe Mã phối hợp này, Xe chiếu theo đường dọc khiến Tướng không thể tiến hay lùi. Mã khóa lối ngang duy nhất. Ở thế khác, chính Mã có thể chiếu bí.',
  },
  'i06l3-02.x': {
    en: 'H1-3 gives mate. Your Horse checks the General in the palace corner, and your Chariot covers both the forward and sideways exits.',
    vi: 'M1/3 chiếu bí. Mã chiếu Tướng ở góc cung, còn Xe của bạn khóa cả lối tiến lẫn lối ngang.',
  },
  'i06l3-03.x': {
    en: 'H9+7 brings your Horse closer. After P8+1, H7+5 mates. Your Chariot covers the retreat and the side exit. An enemy Advisor blocks the way forward.',
    vi: 'M9.7 đưa Mã lại gần cung. Sau B8.1, M7.5 chiếu bí. Xe của bạn khóa đường lùi và lối ngang. Sĩ đối phương chắn lối tiến.',
  },
  'i06l3-04.tempt': {
    en: 'After R6-1 the Advisor blocks with A6-5, saving the General.',
    vi: 'Sau X6/1, Sĩ chặn đường chiếu bằng S6/5, cứu được Tướng.',
  },
  'i06l3-04.x': {
    en: 'H3-2 drives the General to the centre with K6=5. R6-1 mates across the rank. Your General protects the Chariot, and the enemy Elephant and Chariot block the forward and backward steps.',
    vi: 'M3/2 buộc Tướng vào giữa cung bằng Tg6-5. X6/1 chiếu bí theo hàng ngang. Tướng bạn bảo vệ Xe, còn Tượng và Xe đối phương chắn lối tiến và đường lùi.',
  },
  'i06l3-05.tempt': {
    en: 'R1+3 gives check, but the General escapes with K6+1.',
    vi: 'X1.3 chiếu, nhưng Tướng đối phương thoát bằng Tg6.1.',
  },
  'i06l3-05.x': {
    en: 'After H4+3 and the reply K6=5, your Chariot mates with R1+3. Your Horse covers the forward step and one side. An enemy Advisor blocks the other.',
    vi: 'Sau M4.3, nếu đối phương đáp Tg6-5 thì Xe chiếu bí bằng X1.3. Mã khóa lối tiến và một bên. Sĩ đối phương chắn bên kia.',
  },
  'i06l3-06.tempt': {
    en: 'R3=4 gives check, but the General escapes with K6=5.',
    vi: 'X3-4 chiếu, nhưng Tướng đối phương thoát bằng Tg6-5.',
  },
  'i06l3-06.x': {
    en: 'After H7+6 and the reply E7+5, your Chariot mates with R3=4. Your Horse covers the only side exit while your Chariot controls the file.',
    vi: 'Sau M7.6, nếu đối phương đáp T7.5 thì Xe chiếu bí bằng X3-4. Mã khóa lối ngang duy nhất, còn Xe khống chế đường dọc.',
  },
  'i06l3-07.tempt': {
    en: 'R3=5 wins a Cannon, but K5=4 lets the General escape.',
    vi: 'X3-5 bắt được Pháo nhưng Tướng thoát bằng Tg5-4.',
  },
  'i06l3-07.x': {
    en: 'After H6+7 and the reply K5=6, your Chariot mates with R3=4. Your Horse covers the only side exit while your Chariot controls the file.',
    vi: 'Sau M6.7, nếu đối phương đáp Tg5-6 thì Xe chiếu bí bằng X3-4. Mã khóa lối ngang duy nhất, còn Xe khống chế đường dọc.',
  },
  'i06l3.title': {
    en: 'Chariot and Horse',
    vi: 'Xe Mã phối hợp',
  },
  'i06l4-01.text': {
    en: 'The General joins the attack from its own palace. Your Chariot checks along a file and covers both the forward step and the retreat. A sideways step would leave the two Generals facing each other. That makes it mate.',
    vi: 'Tướng trợ chiến ngay từ cung nhà. Xe của bạn chiếu theo đường dọc, khóa cả lối tiến và đường lùi. Nếu đi ngang thì hai Tướng sẽ đối mặt. Vậy là chiếu bí.',
  },
  'i06l4-02.x': {
    en: 'R1=6 mates along the file. Your Chariot covers the forward step, an enemy Advisor blocks the retreat and a sideways step would face your General.',
    vi: 'X1-6 chiếu bí theo đường dọc. Xe khóa lối tiến, Sĩ đối phương chắn đường lùi. Nếu đi ngang, Tướng đối phương sẽ đối mặt với Tướng bạn.',
  },
  'i06l4-03.x': {
    en: 'R7=4 gives mate. Your Chariot checks along the file and covers the retreat. A step towards the centre would leave the Generals facing each other.',
    vi: 'X7-4 chiếu bí. Xe chiếu theo đường dọc và khóa đường lùi. Nếu Tướng bước vào lộ giữa thì hai Tướng sẽ đối mặt.',
  },
  'i06l4-04.tempt': {
    en: 'R9+2 gives check, but the General escapes with K5+1.',
    vi: 'X9.2 chiếu, nhưng Tướng đối phương thoát bằng Tg5.1.',
  },
  'i06l4-04.x': {
    en: 'R9=5 mates on the central file. Your Chariot covers both forward and backward steps. Your Horse covers one side and your General cuts off the other.',
    vi: 'X9-5 chiếu bí trên lộ giữa. Xe khóa cả lối tiến và đường lùi. Mã giữ một bên, còn Tướng bạn khóa bên kia.',
  },
  'i06l4-05.tempt': {
    en: 'R5=4 gives check, but K6+1 takes your Chariot.',
    vi: 'X5-4 chiếu, nhưng đối phương bắt Xe của bạn bằng Tg6.1.',
  },
  'i06l4-05.x': {
    en: 'R5=6 takes the Advisor and opens the central file for your General. After K6-1, R6=4 mates along the file. The enemy General cannot step towards the centre.',
    vi: 'X5-6 bắt Sĩ và mở lộ giữa cho Tướng bạn. Sau Tg6/1, X6-4 chiếu bí theo đường dọc. Tướng đối phương không thể bước sang lộ giữa.',
  },
  'i06l4-06.tempt': {
    en: 'R8=4 gives check, but the General escapes with K6=5.',
    vi: 'X8-4 chiếu, nhưng Tướng đối phương thoát bằng Tg6-5.',
  },
  'i06l4-06.x': {
    en: 'Your General quietly takes the central file with K6=5. After Black retreats with K6-1, R8=4 mates along the file. A sideways step would face your General.',
    vi: 'Tướng bạn đi nước êm Tg6-5 để giữ lộ giữa. Sau khi Tướng đen lùi Tg6/1, X8-4 chiếu bí theo đường dọc. Nếu đi ngang thì hai Tướng sẽ đối mặt.',
  },
  'i06l4-07.tempt': {
    en: 'H8+7 gives check, but the General escapes with K5=4.',
    vi: 'M8.7 chiếu, nhưng Tướng đối phương thoát bằng Tg5-4.',
  },
  'i06l4-07.x': {
    en: 'K5=6 lets your General close one side. After H7+6, H8+7 gives a Trough Horse mate. Your Chariot covers the forward step and an enemy Advisor blocks the other side.',
    vi: 'Tg5-6 đưa Tướng bạn sang khóa một bên. Sau M7.6, M8.7 chiếu bí bằng thế Ngọa tào mã. Xe khóa lối tiến, Sĩ đối phương chắn bên kia.',
  },
  'i06l4-08.tempt': {
    en: 'After C6=5 the enemy Cannon takes yours with C8=5.',
    vi: 'Sau P6-5, Pháo đối phương bắt Pháo của bạn bằng P8-5.',
  },
  'i06l4-08.x': {
    en: 'After C2=5 and E5+7, C6=5 gives a Double Cannon mate. The rear Cannon covers the forward step. An enemy Chariot blocks one side and your General closes the other.',
    vi: 'Sau P2-5 và T5.7, P6-5 chiếu bí bằng thế Trùng pháo. Pháo sau khóa lối tiến. Xe đối phương chắn một bên, Tướng bạn khóa bên kia.',
  },
  'i06l4.title': {
    en: 'The General joins the attack',
    vi: 'Tướng trợ chiến',
  },
  'i06l5-01.text': {
    en: 'Red threatens mate with H1-3. The Horse’s leg is the first point it passes through, one step straight from where it stands. C7=8 puts your Cannon on that point. With its leg blocked, the Horse cannot make the move.',
    vi: 'Đỏ dọa chiếu bí bằng M1/3. Chân Mã là điểm đầu tiên Mã đi qua, cách chỗ Mã đứng một bước theo đường ngang hoặc dọc. P7-8 đưa Pháo của bạn đến đúng điểm đó. Bị cản chân, Mã không đi được nước này.',
  },
  'i06l5-02.text': {
    en: 'Red threatens mate with R9+2. Moving your General doesn’t help. After K4=5, R9+2 still mates. R1=3 puts your Chariot on the line of the coming check. If Red plays R9+2, R3=1 takes the Chariot. You can also take with R1+2. Red recaptures with H7+9 for an even trade.',
    vi: 'Đỏ dọa chiếu bí bằng X9.2. Đi Tướng không giúp ích gì. Sau Tg4-5, Đỏ vẫn chiếu bí bằng X9.2. X1-3 đưa Xe ra đón đường chiếu. Nếu Đỏ đi X9.2, bạn bắt Xe bằng X3-1. Bạn cũng có thể bắt Xe bằng X1.2. Đỏ bắt lại bằng M7.9, hai bên đổi ngang.',
  },
  'i06l5-03.x': {
    en: 'Red threatens mate with H9+7. A5+4 blocks the file of Red’s General, so K5=4 answers the check. A5+6 or A5-4 frees the centre for K5+1 instead.',
    vi: 'Đỏ dọa chiếu bí bằng M9.7. S5.4 đưa Sĩ ra chắn lộ của Tướng đỏ nên khi Mã chiếu, bạn có thể đi Tg5-4. S5.6 hoặc S5/4 cũng được vì để trống giữa cung cho Tướng tiến Tg5.1.',
  },
  'i06l5-04.x': {
    en: 'Red threatens mate with -R=6. R3+1 prepares to block that check with R3=4. Moving your General works too. After K4-1, you can answer -R=6 with K4=5.',
    vi: 'Đỏ dọa chiếu bí bằng Xs-6. X3.1 chuẩn bị chặn đường chiếu bằng X3-4. Ở đây đi Tướng cũng được. Sau Tg4/1, nếu Xe chiếu Xs-6 thì Tướng thoát bằng Tg4-5.',
  },
  'i06l5-05.e9d9': {
    en: 'After K5=4, your opponent checks twice with R8+2 and R8-1, then takes your Chariot with R8=1.',
    vi: 'Sau Tg5-4, đối phương chiếu hai lần bằng X8.2 và X8/1 rồi bắt Xe của bạn bằng X8-1.',
  },
  'i06l5-05.e9e8': {
    en: 'After K5+1, your opponent gives mate at once with R8+1.',
    vi: 'Sau Tg5.1, đối phương chiếu bí ngay bằng X8.1.',
  },
  'i06l5-05.e9f9': {
    en: 'After K5=6, your opponent checks twice with R8+2 and R8-1, then takes your Chariot with R8=1.',
    vi: 'Sau Tg5-6, đối phương chiếu hai lần bằng X8.2 và X8/1 rồi bắt Xe của bạn bằng X8-1.',
  },
  'i06l5-05.ok': {
    en: 'R9=4 puts your Chariot on the Horse’s leg. That stops the check without moving your General.',
    vi: 'X9-4 đưa Xe vào cản chân Mã. Bạn đỡ được nước chiếu mà không cần đi Tướng.',
  },
  'i06l5-06.tempt': {
    en: 'After K4+1, your opponent gives mate at once with R1=6.',
    vi: 'Sau Tg4.1, đối phương chiếu bí ngay bằng X1-6.',
  },
  'i06l5-06.x': {
    en: 'Red threatens R1=6 mate. The Horse covers the side exit. A6-5 brings your Advisor back so it can block the Chariot’s check R1=6 with A5+4.',
    vi: 'Đỏ dọa chiếu bí bằng X1-6. Mã đã khóa lối ngang. S6/5 đưa Sĩ về để khi Xe chiếu X1-6, Sĩ có thể chặn bằng S5.4.',
  },
  'i06l5-07.tempt': {
    en: 'After K4+1, your opponent gives mate at once with R2=6.',
    vi: 'Sau Tg4.1, đối phương chiếu bí ngay bằng X2-6.',
  },
  'i06l5-08.tempt': {
    en: 'After K5=4, your opponent gives mate at once with R9+4.',
    vi: 'Sau Tg5-4, đối phương chiếu bí ngay bằng X9.4.',
  },
  'i06l5-09.tempt': {
    en: 'After K5=6, your opponent gives mate at once with H4+5.',
    vi: 'Sau Tg5-6, đối phương chiếu bí ngay bằng M4.5.',
  },
  'i06l5-10.tempt': {
    en: 'After R9+9, R6+2 checks. If you play K5+1, R2+2 mates.',
    vi: 'Sau X9.9, đối phương chiếu X6.2. Nếu bạn đi Tg5.1, đối phương chiếu bí bằng X2.2.',
  },
  'i06l5.title': {
    en: 'Stop mate one move early',
    vi: 'Ngăn chiếu bí trước một nước',
  },
  // ---------- end i06 ----------
  // ---------- i07 (S3.6.c) ----------
  'i07-c01.tempt': {
    en: 'R6-4 guards the mating point, but H7-5 checks. Two Chariot checks follow, then your Chariot falls.',
    vi: 'X6/4 giữ điểm chiếu bí, nhưng Mã chiếu M7/5. Xe đối phương chiếu tiếp hai lần rồi bắt Xe của bạn.',
  },
  'i07-c02.tempt': {
    en: 'After C2=3, R1+9 checks. If you play K4+1, R1=7 takes your Elephant.',
    vi: 'Sau P2-3, đối phương chiếu X1.9. Nếu bạn đi Tg4.1, đối phương bắt Tượng bằng X1-7.',
  },
  'i07-c03.tempt': {
    en: 'R4=6 leaves your Elephant open to capture with R3+3.',
    vi: 'Sau X4-6, đối phương bắt được Tượng của bạn bằng X3.3.',
  },
  'i07-c04.tempt': {
    en: 'After R2=6, your opponent checks with R3+2 and R3+1, then takes your Elephant with R3=7.',
    vi: 'Sau X2-6, đối phương chiếu X3.2 rồi X3.1 và bắt Tượng bằng X3-7.',
  },
  'i07-c05.b3b7': {
    en: 'R2-4 takes the other Chariot. The attacker still takes yours with check by playing R7+1.',
    vi: 'X2/4 bắt Xe kia. Xe đang dọa chiếu bí vẫn đi X7.1 bắt Xe của bạn và chiếu.',
  },
  'i07-c05.b3c3': {
    en: 'R2=3 protects your Chariot, but after R7+1 and your recapture R3-5, P5+1 takes a Soldier.',
    vi: 'X2-3 bảo vệ Xe, nhưng sau X7.1, bạn bắt lại bằng X3/5 rồi mất Tốt vì B5.1.',
  },
  'i07-c05.c8b8': {
    en: 'After R3=2, R8+1 takes your Chariot with check. You take back with R2-5, then R7+2 takes your Elephant.',
    vi: 'Sau X3-2, đối phương vừa bắt Xe vừa chiếu bằng X8.1. Bạn bắt lại bằng X2/5 rồi mất Tượng vì X7.2.',
  },
  'i07-c05.ok': {
    en: 'R3+1 takes the Chariot that threatens mate with R7+1. After R8=7 takes back, the exchange is even.',
    vi: 'X3.1 bắt Xe đang dọa chiếu bí bằng X7.1. Đối phương bắt lại bằng X8-7, hai bên đổi ngang.',
  },
  'i07-c06.tempt': {
    en: 'R4=5 puts your Chariot in the path of your opponent’s front Chariot, which takes it with +R+3.',
    vi: 'X4-5 đưa Xe vào đường đi của Xe trước bên đối phương. Xe trước bắt luôn Xe của bạn bằng Xt.3.',
  },
  'i07-c07.tempt': {
    en: 'R6-5 saves your Chariot, but R3=1 takes your Horse.',
    vi: 'X6/5 cứu được Xe nhưng đối phương bắt Mã bằng X3-1.',
  },
  'i07-c08.tempt': {
    en: 'After A4+5, R1=4 checks. If you block with A5+6, R4+1 takes the Advisor with mate.',
    vi: 'Sau S4.5, đối phương chiếu X1-4. Nếu bạn chặn bằng S5.6, đối phương bắt Sĩ và chiếu bí bằng X4.1.',
  },
  'i07-c09.tempt': {
    en: 'H2+3 checks, but C6-4 blocks your Horse’s leg.',
    vi: 'M2.3 chiếu, nhưng Pháo về cản chân Mã bằng P6/4.',
  },
  'i07-c09.x': {
    en: 'Your opponent threatens mate with C5=4. H2+4 checks and forces K5+1. Your Chariot mates with R7+1.',
    vi: 'Đối phương dọa chiếu bí bằng P5-4. M2.4 chiếu buộc Tướng tiến Tg5.1. Xe của bạn chiếu bí bằng X7.1.',
  },
  'i07-c10.b9b2': {
    en: 'R2+7 comes too late. C7=6 mates at once.',
    vi: 'X2.7 quá chậm. Đối phương chiếu bí ngay bằng P7-6.',
  },
  'i07-c10.b9f9': {
    en: 'R2=6 gives no check, so C7=6 mates first.',
    vi: 'X2-6 không chiếu nên đối phương chiếu bí trước bằng P7-6.',
  },
  'i07-c10.h7h6': {
    en: 'C8+1 guards the mating point, but the Horse checks with H7+5, checks again and takes your Chariot.',
    vi: 'P8.1 giữ điểm chiếu bí, nhưng Mã chiếu M7.5, chiếu tiếp rồi bắt Xe của bạn.',
  },
  'i07-c10.ok': {
    en: 'K4-1 brings your General back so it can step to the middle when C7=6 checks.',
    vi: 'Tg4/1 đưa Tướng lùi một bước để khi Pháo chiếu P7-6, Tướng có thể bước sang lộ giữa.',
  },
  'i07-c11.tempt': {
    en: 'R2-2 puts your Chariot in the path of the enemy Chariot. R1=8 takes yours.',
    vi: 'X2/2 lùi đúng vào đường Xe đối phương. Bạn mất Xe sau X1-8.',
  },
  'i07-c12.tempt': {
    en: 'R5+2 takes an Elephant with check, but the other Elephant takes your Chariot with E3+5.',
    vi: 'X5.2 vừa bắt Tượng vừa chiếu, nhưng Tượng kia bắt lại Xe bằng T3.5.',
  },
  'i07-c13.tempt': {
    en: 'R9=8 puts your Chariot on the enemy Chariot’s file. R2+4 takes it.',
    vi: 'X9-8 đưa Xe vào cùng lộ với Xe đối phương và bị bắt bằng X2.4.',
  },
  'i07-c14.f0f1': {
    en: 'K4+1 moves your General out, but P3+1 takes your Elephant.',
    vi: 'Tg4.1 đưa Tướng lên, nhưng đối phương bắt Tượng bằng B3.1.',
  },
  'i07-c14.g0e2': {
    en: 'E3+5 opens an exit through the middle, but P3+1 takes your other Elephant.',
    vi: 'T3.5 mở lối thoát vào giữa cung, nhưng Tốt bắt Tượng kia bằng B3.1.',
  },
  'i07-c14.i0i1': {
    en: 'R1+1 guards against mate, but R7+2 takes your Elephant.',
    vi: 'X1.1 đỡ được đòn chiếu bí, nhưng đối phương bắt Tượng bằng X7.2.',
  },
  'i07-c14.ok': {
    en: 'E7+5 saves the Elephant from the Soldier. With the Elephant between the Generals, your General can step to the middle.',
    vi: 'T7.5 đưa Tượng thoát khỏi Tốt. Có Tượng chắn giữa hai Tướng, Tướng bạn có thể bước vào lộ giữa.',
  },
  'i07-c15.tempt': {
    en: 'After R4=3, R4+2 threatens your Advisor. If you play P5=6, R4=6 takes it with check.',
    vi: 'Sau X4-3, đối phương đi X4.2 dọa bắt Sĩ. Nếu bạn đi B5-6, đối phương bắt Sĩ và chiếu bằng X4-6.',
  },
  'i07-c16.tempt': {
    en: 'K6=5 moves your General aside, but the front Chariot still takes yours with check by playing +R=2 and then escapes.',
    vi: 'Tg6-5 đưa Tướng sang bên, nhưng Xe trước của đối phương vẫn đi Xt-2 vừa bắt Xe vừa chiếu rồi thoát được.',
  },
  'i07-g1.done': {
    en: 'You held for four moves and now have a counter-threat.',
    vi: 'Bạn đã trụ vững qua bốn nước và giờ còn có đòn dọa lại.',
  },
  'i07-g1.n1.f8f7': {
    en: 'R6+1 takes the front Chariot before it can mate with +R+1.',
    vi: 'X6.1 bắt Xe trước, ngăn đòn chiếu bí Xt.1.',
  },
  'i07-g1.n1.reply': {
    en: 'Red takes back with R4+1 and threatens the same step again, R4+1.',
    vi: 'Đỏ bắt lại bằng X4.1 rồi dọa tiến thêm một bước nữa cũng bằng X4.1.',
  },
  'i07-g1.n2.e5f5': {
    en: 'R5=6 offers your last Chariot. After R4-2 takes it and your Horse takes back, the Cannon wins an Advisor.',
    vi: 'X5-6 mời đổi Xe cuối cùng. Sau khi Đỏ bắt Xe bằng X4/2 và Mã bạn bắt lại, Pháo đỏ bắt được Sĩ.',
  },
  'i07-g1.n2.e8d8': {
    en: 'K5=4 moves your General aside before the Chariot checks.',
    vi: 'Tg5-4 đưa Tướng sang bên trước khi Xe chiếu.',
  },
  'i07-g1.n2.reply': {
    en: 'Red advances again with R4+1, giving check.',
    vi: 'Đỏ lại tiến Xe X4.1, chiếu Tướng.',
  },
  'i07-g1.n3.d8d7': {
    en: 'After K4+1, the Cannon checks with C2-2 and you lose material.',
    vi: 'Sau Tg4.1, Pháo đỏ chiếu P2/2 khiến bạn thiệt quân.',
  },
  'i07-g1.n3.d9e8': {
    en: 'A4+5 brings your Advisor between the Chariot and your General.',
    vi: 'S4.5 đưa Sĩ vào chắn giữa Xe và Tướng bạn.',
  },
  'i07-g1.n3.f9e8': {
    en: 'A6+5 brings your Advisor between the Chariot and your General.',
    vi: 'S6.5 đưa Sĩ vào chắn giữa Xe và Tướng bạn.',
  },
  'i07-g1.n3.reply': {
    en: 'C2-1 lines up the Cannon with the Chariot. Red threatens R4-3, uncovering check from the Cannon to win your central Chariot.',
    vi: 'P2/1 đưa Pháo về cùng hàng với Xe. Đỏ dọa đi X4/3 mở đường cho Pháo chiếu để bắt Xe của bạn trên lộ giữa.',
  },
  'i07-g1.n4a.e5h5': {
    en: 'R5=8 saves your Chariot and attacks the Cannon. H5+7 would bring a second attacker.',
    vi: 'X5-8 vừa cứu Xe vừa đuổi Pháo. Đi tiếp M5.7 thì cả Xe lẫn Mã đều đuổi Pháo.',
  },
  'i07-g1.n4a.e7g6': {
    en: 'H5+7 guards your Chariot and attacks both the Cannon and the Chariot. H7-6 would take the Chariot.',
    vi: 'M5.7 vừa bảo vệ Xe của bạn vừa dọa bắt cả Pháo lẫn Xe đỏ. Mã có thể bắt Xe bằng M7/6.',
  },
  'i07-g1.n4b.e5h5': {
    en: 'R5=8 saves your Chariot and attacks the Cannon. H5+7 would bring a second attacker.',
    vi: 'X5-8 vừa cứu Xe vừa đuổi Pháo. Đi tiếp M5.7 thì cả Xe lẫn Mã đều đuổi Pháo.',
  },
  'i07-g1.n4b.e7g6': {
    en: 'H5+7 guards your Chariot and attacks both the Cannon and the Chariot. H7-6 would take the Chariot.',
    vi: 'M5.7 vừa bảo vệ Xe của bạn vừa dọa bắt cả Pháo lẫn Xe đỏ. Mã có thể bắt Xe bằng M7/6.',
  },
  'i07-g1.p': {
    en: 'Black to move. Hold for four moves without losing material. On move four, make a counter-threat to mate within two moves or win at least an Advisor’s worth of material.',
    vi: 'Đen đi. Hãy trụ vững bốn nước mà không thiệt quân. Ở nước thứ tư, hãy dọa lại bằng đòn chiếu bí trong hai nước hoặc đòn thắng quân có giá trị ít nhất bằng một Sĩ.',
  },
  'i07-g1.x': {
    en: 'Exchange one attacking Chariot and move your General aside. Block the next check, then make a counter-threat.',
    vi: 'Đổi bớt một Xe đang tấn công rồi đưa Tướng sang bên. Chặn nước chiếu tiếp theo rồi dọa lại.',
  },
  'i07-p01.tempt': {
    en: 'H6-7 fails to stop R2+1, which gives mate.',
    vi: 'M6/7 không ngăn được đòn chiếu bí X2.1.',
  },
  'i07-p01.x': {
    en: 'Your opponent threatens mate with R2+1. R4+1 takes the other Chariot, which controls the middle rank of your palace. R2=6 takes back.',
    vi: 'Đối phương dọa chiếu bí bằng X2.1. X4.1 bắt Xe kia đang khống chế hàng ngang giữa cung bạn. Đối phương bắt lại bằng X2-6.',
  },
  'i07-p02.tempt': {
    en: 'H4-5 saves your Horse and attacks an Advisor, but H4-2 takes your Chariot.',
    vi: 'M4/5 vừa cứu Mã vừa đuổi Sĩ, nhưng đối phương bắt Xe bằng M4/2.',
  },
  'i07-p02.x': {
    en: 'The Horse threatens H4-6 against your Horse and H4-2 against your Chariot. R8+2 moves your Chariot away with check, leaving time to save your Horse.',
    vi: 'Mã đối phương dọa bắt Mã bằng M4/6 hoặc bắt Xe bằng M4/2. X8.2 vừa đưa Xe thoát vừa chiếu nên bạn còn kịp cứu Mã.',
  },
  'i07-p03.tempt': {
    en: '+R=2 attacks a Chariot, but +R=1 takes your rear Chariot.',
    vi: 'Xt-2 đuổi Xe, nhưng đối phương bắt Xe sau của bạn bằng Xt-1.',
  },
  'i07-p03.x': {
    en: 'Your opponent threatens mate with -R+3. Your rear Chariot crosses the back rank with -R=2 to take your opponent’s front Chariot. R8+4 takes back.',
    vi: 'Đối phương dọa chiếu bí bằng Xs.3. Xe sau của bạn đi ngang trên hàng cuối bằng Xs-2 để bắt Xe trước của đối phương. Đối phương bắt lại bằng X8.4.',
  },
  'i07.desc': {
    en: 'Learn to stop mate in one or two moves, exchange an attacker and make a stronger counter-threat. Choose a defence that leaves no new weakness.',
    vi: 'Học cách ngăn đòn chiếu bí trong một hoặc hai nước, đổi quân đang tấn công hoặc dọa lại bằng đòn mạnh hơn. Chọn cách đỡ không để lộ điểm yếu mới.',
  },
  'i07.fb.counter.error': {
    en: 'Is your counter-threat fast enough? What if your opponent goes ahead with the attack?',
    vi: 'Bạn dọa lại có kịp không? Nếu đối phương cứ tấn công thì sao?',
  },
  'i07.fb.counter.key': {
    en: 'Your opponent must respond or lose at least as much as they gain.',
    vi: 'Nếu không đỡ, đối phương sẽ mất ít nhất bằng những gì họ bắt được.',
  },
  'i07.fb.counter.purpose': {
    en: 'You answer the attack with a check or a counter-threat.',
    vi: 'Bạn đáp lại đòn tấn công bằng cách chiếu hoặc dọa lại.',
  },
  'i07.fb.later.error': {
    en: 'Even if you stop the first threat, what can your opponent attack next?',
    vi: 'Dù bạn đỡ được đòn dọa đầu tiên, đối phương còn có thể tấn công đâu nữa?',
  },
  'i07.fb.later.key': {
    en: 'Even if your opponent checks or captures next, you can respond without losing material.',
    vi: 'Dù đối phương có chiếu hay bắt quân tiếp, bạn vẫn có cách đỡ mà không thiệt quân.',
  },
  'i07.fb.later.purpose': {
    en: 'You stop the threat without creating a new weakness.',
    vi: 'Bạn đỡ được đòn dọa mà không để lộ điểm yếu mới.',
  },
  'i07.fb.race.error': {
    en: 'Your opponent threatens mate next move. What can they play after your move?',
    vi: 'Đối phương dọa chiếu bí ngay nước tới. Sau nước bạn vừa đi, đối phương có thể đi gì?',
  },
  'i07.fb.race.key': {
    en: 'The only legal reply to your first check still allows mate.',
    vi: 'Đối phương chỉ có một cách đỡ nước chiếu đầu tiên và vẫn bị chiếu bí.',
  },
  'i07.fb.race.purpose': {
    en: 'Both your moves give check, so your opponent never has time to give mate.',
    vi: 'Bạn chiếu cả hai nước nên đối phương không kịp chiếu bí.',
  },
  'i07.fb.trade.error': {
    en: 'Which enemy piece must you remove to stop the attack?',
    vi: 'Bạn cần loại quân nào của đối phương để chặn đòn tấn công?',
  },
  'i07.fb.trade.key': {
    en: 'Your opponent takes back on the same point. The exchange is even and the threat is gone.',
    vi: 'Đối phương bắt lại ngay tại đó. Hai bên đổi ngang và bạn đỡ được đòn dọa.',
  },
  'i07.fb.trade.purpose': {
    en: 'You exchange a piece of equal value for the piece the attack depends on.',
    vi: 'Bạn đổi ngang để loại quân chủ chốt trong đòn tấn công.',
  },
  'i07.h.counter': {
    en: 'If your opponent takes one piece, what can you win or threaten elsewhere?',
    vi: 'Nếu đối phương bắt một quân, bạn có thể bắt quân hay dọa gì ở chỗ khác?',
  },
  'i07.h.later': {
    en: 'For each defence against mate, look for your opponent’s next check or capture.',
    vi: 'Với mỗi cách đỡ chiếu bí, hãy tìm nước chiếu hoặc bắt quân tiếp theo của đối phương.',
  },
  'i07.h.race': {
    en: 'Your opponent threatens mate next move. Keep checking. Which check lets you mate next move, whatever the reply?',
    vi: 'Đối phương dọa chiếu bí ngay nước tới. Hãy chiếu liên tiếp. Nước chiếu nào giúp bạn chiếu bí ngay nước sau, dù đối phương đỡ thế nào?',
  },
  'i07.h.time': {
    en: 'Can one piece escape with check, giving you time to meet the other threat?',
    vi: 'Quân nào có thể vừa thoát vừa chiếu để bạn kịp đỡ đòn dọa kia?',
  },
  'i07.h.trade': {
    en: 'Which enemy piece does the attack depend on? Can you exchange that piece?',
    vi: 'Đòn tấn công dựa vào quân nào của đối phương? Bạn có thể đổi quân đó không?',
  },
  'i07.h.two': {
    en: 'Picture the first check. After your move, how will you answer it?',
    vi: 'Hãy hình dung nước chiếu đầu tiên. Sau nước bạn định đi, bạn sẽ đỡ thế nào?',
  },
  'i07.p.counter': {
    en: 'Two of your pieces are under attack. Make a counter-threat.',
    vi: 'Hai quân của bạn đang bị tấn công. Hãy dọa lại.',
  },
  'i07.p.fork': {
    en: 'Your Horse and Chariot are both under attack. Defend with an exchange.',
    vi: 'Mã và Xe của bạn cùng bị tấn công. Hãy đổi quân để đỡ.',
  },
  'i07.p.later': {
    en: 'Several moves prevent mate. Choose one that also stops the next attack.',
    vi: 'Có nhiều nước ngăn được chiếu bí. Hãy chọn nước đỡ được cả đòn tiếp theo.',
  },
  'i07.p.line': {
    en: 'Two threats come one after the other. Answer both.',
    vi: 'Đối phương dọa hai lần liên tiếp. Hãy đỡ cả hai đòn.',
  },
  'i07.p.one': {
    en: 'Your opponent threatens mate in one. Stop it without allowing mate in two.',
    vi: 'Đối phương dọa chiếu bí ngay nước tới. Hãy đỡ sao cho đối phương cũng không thể chiếu bí trong hai nước.',
  },
  'i07.p.race': {
    en: 'Your opponent threatens mate. Get there first by giving mate in two moves.',
    vi: 'Đối phương dọa chiếu bí. Hãy chiếu bí trước trong hai nước.',
  },
  'i07.p.time': {
    en: 'Your opponent makes two threats at once. Gain time with a check.',
    vi: 'Đối phương cùng lúc dọa hai đòn. Hãy chiếu để có thêm thời gian.',
  },
  'i07.p.trade': {
    en: 'Your opponent threatens mate. Stop it with an exchange.',
    vi: 'Đối phương dọa chiếu bí. Hãy đổi quân để đỡ.',
  },
  'i07.p.two': {
    en: 'Your opponent threatens mate in two, starting with a check. Stop the attack.',
    vi: 'Đối phương dọa chiếu bí trong hai nước, bắt đầu bằng một nước chiếu. Hãy đỡ đòn này.',
  },
  'i07.r.check': {
    en: 'Your check demands a reply, giving you time to save the other piece too.',
    vi: 'Đối phương phải đỡ chiếu nên bạn còn kịp cứu cả quân kia.',
  },
  'i07.r.counter': {
    en: 'If your opponent takes a piece, you can give mate or win at least as much elsewhere.',
    vi: 'Nếu đối phương bắt quân, bạn có thể chiếu bí hoặc bắt quân ở nơi khác mà không bị thiệt.',
  },
  'i07.r.holds': {
    en: 'You can now answer the opening move of the attack and prevent mate within two moves.',
    vi: 'Giờ bạn có cách đáp nước mở đầu đòn tấn công để tránh bị chiếu bí trong hai nước.',
  },
  'i07.r.later.loses': {
    en: 'You stop the first threat, but your opponent can still win material.',
    vi: 'Bạn đỡ được đòn đầu, nhưng đối phương vẫn có thể thắng quân.',
  },
  'i07.r.later.mate': {
    en: 'You stop the first threat, but your opponent can still force mate within two moves.',
    vi: 'Bạn đỡ được đòn đầu, nhưng đối phương vẫn có thể ép chiếu bí trong hai nước.',
  },
  'i07.r.slow.loses': {
    en: 'Your counter-threat comes too late to prevent a loss of material.',
    vi: 'Bạn dọa lại quá chậm nên bị thiệt quân trước.',
  },
  'i07.r.slow.mate': {
    en: 'Your counter-threat comes too late and your opponent mates first.',
    vi: 'Bạn dọa lại quá chậm nên đối phương chiếu bí trước.',
  },
  'i07.r.trade.loses': {
    en: 'You take a piece, but the attacker stays and you lose more than you gain.',
    vi: 'Bạn bắt được quân nhưng quân tấn công vẫn còn nên bạn mất nhiều hơn được.',
  },
  'i07.r.trade.mate': {
    en: 'You take a piece, but the attack continues and your opponent gives mate.',
    vi: 'Bạn bắt được quân, nhưng đối phương vẫn tiếp tục tấn công và chiếu bí.',
  },
  'i07.title': {
    en: 'Tactical defence, exchanges and counter-threats',
    vi: 'Phòng thủ chiến thuật, đổi quân và dọa lại',
  },
  'i07l1-01.text': {
    en: 'First ask what your opponent threatens. Here R2=6 mates. Only H3-5 stops it. The Horse stands between the Generals so yours can step to the middle. But R2+2 checks and mate follows. Always look for the next threat too.',
    vi: 'Trước hết, hãy xem đối phương dọa gì. Ở đây X2-6 chiếu bí. Chỉ M3/5 mới đỡ được vì Mã chắn giữa hai Tướng, cho Tướng bạn đường vào giữa cung. Nhưng đối phương chiếu X2.2 rồi chiếu bí. Hãy tính cả đòn dọa tiếp theo.',
  },
  'i07l1-02.x': {
    en: 'The Soldier threatens mate with P7=6. R7=4 gives check and guards the point where the Soldier would land.',
    vi: 'Tốt dọa chiếu bí bằng B7-6. X7-4 vừa chiếu vừa giữ điểm Tốt định đến.',
  },
  'i07l1-03.x': {
    en: 'To meet R8+6, step aside with K5=6 or K5=4. Your General can then leave the back rank when the Chariot checks. You can also check first with R7+7.',
    vi: 'Để đỡ X8.6, Tướng có thể đi ngang Tg5-6 hoặc Tg5-4 rồi rời hàng cuối khi Xe chiếu. Bạn cũng có thể chiếu trước bằng X7.7.',
  },
  'i07l1-04.tempt': {
    en: 'R2+3 attacks the Elephant, but H1+3 mates.',
    vi: 'X2.3 đuổi Tượng, nhưng đối phương chiếu bí bằng M1.3.',
  },
  'i07l1-04.x': {
    en: 'Any Advisor move, such as A5+6, gives your General an escape after H1+3. R2=7 prepares to take the Horse when it checks. R2=6 and R2+2 give check first.',
    vi: 'Đi Sĩ nước nào, chẳng hạn S5.6, cũng mở lối cho Tướng thoát khi Mã chiếu M1.3. X2-7 chuẩn bị bắt Mã khi Mã chiếu. X2-6 và X2.2 đều chiếu trước.',
  },
  'i07l1-05.text': {
    en: 'Look two moves ahead. Which check comes first? Where can your General go? After H4+2 checks, you have two choices. If you step to the middle with K6=5, R1-1 mates. If you take the Soldier with K6-1, R1=3 takes your Elephant with mate.',
    vi: 'Hãy tính trước hai nước. Đối phương sẽ chiếu nước nào trước? Tướng bạn đi đâu được? Khi Mã chiếu M4.2, bạn có hai cách đỡ. Nếu Tướng đi vào giữa cung bằng Tg6-5, Xe chiếu bí bằng X1/1. Nếu Tướng lùi bắt Tốt bằng Tg6/1, Xe bắt Tượng và chiếu bí bằng X1-3.',
  },
  'i07l1-06.tempt': {
    en: 'A4+5 blocks your General’s way to the middle, so H4+2 mates at once.',
    vi: 'S4.5 chắn lối vào giữa cung của Tướng bạn nên M4.2 chiếu bí ngay.',
  },
  'i07l1-06.x': {
    en: 'A6-5 leaves only the Horse between the Generals, so it cannot play H4+2. R2=5 takes the Soldier instead. Then after H4+2, K6=5 and R1-1, your General can step forward.',
    vi: 'Sau S6/5, chỉ còn Mã chắn giữa hai Tướng nên Mã không thể đi M4.2. Bạn cũng có thể bắt Tốt bằng X2-5. Khi đó, sau M4.2, Tg6-5 và X1/1, Tướng bạn có thể tiến lên.',
  },
  'i07l1-07.tempt': {
    en: 'After R6=4, H8+6 checks. If R4-3 takes the Horse, R8=6 takes your Chariot.',
    vi: 'Sau X6-4, Mã chiếu M8.6. Nếu bạn bắt Mã bằng X4/3, đối phương bắt Xe bằng X8-6.',
  },
  'i07l1-07.x': {
    en: 'A6+5 or A4+5 guards the point where H8+6 checks. R6=5 checks first. R6-4 brings your Chariot back so it can block the Horse’s leg after the check.',
    vi: 'S6.5 hoặc S4.5 giữ điểm Mã định đến để chiếu M8.6. X6-5 chiếu trước. X6/4 kéo Xe về để khi Mã chiếu, Xe có thể cản chân Mã.',
  },
  'i07l1-08.tempt': {
    en: 'R1+5 wins a Soldier, but R8=6 checks. If you block with R1=4, R6+2 takes your Chariot with mate.',
    vi: 'X1.5 bắt được Tốt, nhưng đối phương chiếu X8-6. Nếu bạn chặn bằng X1-4, đối phương bắt Xe và chiếu bí bằng X6.2.',
  },
  'i07l1-08.x': {
    en: 'Only H7+5 stops the threat of R8=6 without allowing mate in two or an immediate loss of material. Your Horse guards the point where the Chariot would check.',
    vi: 'Chỉ M7.5 mới đỡ được đòn X8-6 mà không bị thiệt quân ngay hoặc bị chiếu bí trong hai nước. Mã giữ đúng điểm Xe định đến để chiếu.',
  },
  'i07l1-09.tempt': {
    en: 'R3=2 offers an exchange, but nothing protects your Chariot. R8+2 takes it.',
    vi: 'X3-2 mời đổi Xe, nhưng Xe của bạn không có quân bảo vệ nên bị bắt bằng X8.2.',
  },
  'i07l1-09.x': {
    en: 'Your Elephant must stay between the Generals. If your Chariot blocks R8+3, your opponent takes it with mate. K5=4 moves your General off the central file, freeing the Elephant to block instead.',
    vi: 'Tượng phải đứng giữa hai Tướng. Nếu Xe chặn nước chiếu X8.3, đối phương sẽ bắt Xe và chiếu bí. Tg5-4 đưa Tướng ra khỏi lộ giữa nên Tượng có thể ra chặn thay Xe.',
  },
  'i07l1.title': {
    en: 'Stop the threat',
    vi: 'Đỡ đòn dọa',
  },
  'i07l2-01.text': {
    en: 'One Chariot threatens mate with R6+1. The other controls the rank in front of your General, cutting off the escape. R7+1 takes that second Chariot. Your opponent takes back for an even exchange. The remaining Chariot cannot give mate on its own here.',
    vi: 'Một Xe dọa chiếu bí bằng X6.1. Xe kia khống chế hàng ngang ngay trước mặt Tướng bạn, khóa lối thoát. X7.1 bắt Xe thứ hai đó. Đối phương bắt lại, hai bên đổi ngang. Ở thế này, Xe còn lại không đủ sức chiếu bí.',
  },
  'i07l2-02.x': {
    en: 'R4+1 takes the Chariot that threatens mate with R6+1. The other Chariot takes back with R3=6.',
    vi: 'X4.1 bắt Xe đang dọa chiếu bí bằng X6.1. Xe kia bắt lại bằng X3-6.',
  },
  'i07l2-03.x': {
    en: 'One Chariot threatens mate with R7-1. R2-4 takes the other Chariot, freeing the back rank for your General. The first Chariot takes back with R7=8.',
    vi: 'Một Xe dọa chiếu bí bằng X7/1. X2/4 bắt Xe kia, mở đường cho Tướng lùi về hàng cuối. Xe thứ nhất bắt lại bằng X7-8.',
  },
  'i07l2-04.text': {
    en: 'Which Chariot should you exchange? Your opponent threatens to take yours with mate by playing R9+1. R1+1 takes the attacker and the other Chariot takes back for an even exchange. R2-3 takes the wrong Chariot. R9+1 still takes yours with check, and you lose an Advisor next.',
    vi: 'Nên đổi Xe nào? Đối phương dọa bắt Xe và chiếu bí bằng X9.1. X1.1 bắt Xe đang tấn công. Xe kia bắt lại, hai bên đổi ngang. Nếu bạn bắt nhầm Xe bằng X2/3, đối phương vẫn đi X9.1 bắt Xe và chiếu, rồi bắt thêm Sĩ.',
  },
  'i07l2-05.tempt': {
    en: 'R6-3 guards the mating point, but H9-7 takes your Horse.',
    vi: 'X6/3 giữ điểm chiếu bí, nhưng đối phương bắt Mã bằng M9/7.',
  },
  'i07l2-05.x': {
    en: 'H3-1 takes the Horse that threatens mate with H9+7. The Chariot takes back with R9-2.',
    vi: 'M3/1 bắt Mã đang dọa chiếu bí bằng M9.7. Xe bắt lại bằng X9/2.',
  },
  'i07l2-06.tempt': {
    en: 'H4-5 takes the Cannon, but H7-9 takes your Chariot.',
    vi: 'M4/5 bắt được Pháo, nhưng đối phương bắt Xe bằng M7/9.',
  },
  'i07l2-06.x': {
    en: 'The Horse threatens to take your Horse with H7-6 or your Chariot with H7-9. H4-3 takes that Horse. The Cannon takes back with C5=7.',
    vi: 'Mã đối phương dọa bắt Mã bằng M7/6 hoặc bắt Xe bằng M7/9. M4/3 bắt ngay Mã đó. Pháo bắt lại bằng P5-7.',
  },
  'i07l2-07.c7h7': {
    en: 'C3=8 wins a Chariot, but H4+3 mates.',
    vi: 'P3-8 bắt được Xe, nhưng Mã chiếu bí bằng M4.3.',
  },
  'i07l2-07.e9f9': {
    en: 'K5=6 steps aside, but R2+2 takes your Chariot with check.',
    vi: 'Tg5-6 đưa Tướng sang bên, nhưng đối phương vừa bắt Xe vừa chiếu bằng X2.2.',
  },
  'i07l2-07.h9h7': {
    en: 'R8+2 wins a Chariot, but H4+3 mates.',
    vi: 'X8.2 bắt được Xe, nhưng Mã chiếu bí bằng M4.3.',
  },
  'i07l2-07.ok': {
    en: 'R8=6 pins the Horse. H4+3 would expose its General to check from your Chariot.',
    vi: 'X8-6 ghim Mã. Nếu Mã đi M4.3 thì Xe của bạn sẽ chiếu Tướng đối phương.',
  },
  'i07l2-08.tempt': {
    en: 'R8=9 avoids the exchange, but R2=5 takes a Soldier with check.',
    vi: 'X8-9 tránh đổi Xe, nhưng đối phương vừa bắt Tốt vừa chiếu bằng X2-5.',
  },
  'i07l2-08.x': {
    en: 'Your opponent threatens to take your Chariot with mate by playing R2+4. R8+4 takes the attacker first. The Horse takes back with H3-2.',
    vi: 'Đối phương dọa bắt Xe và chiếu bí bằng X2.4. X8.4 bắt Xe đối phương trước. Mã bắt lại bằng M3/2.',
  },
  'i07l2.title': {
    en: 'Defend by exchange',
    vi: 'Đổi quân để phòng thủ',
  },
  'i07l3-01.text': {
    en: 'Your opponent threatens to take your Cannon with E7+9. You can move the Cannon to safety, but R1=7 makes a stronger counter-threat. If they take, R7+3 mates. That buys you time. Look at their best reply, K4=5. Now C1+1 saves your Cannon and attacks the Chariot their General just left unprotected.',
    vi: 'Đối phương dọa bắt Pháo bằng T7.9. Bạn có thể đưa Pháo đến nơi an toàn, nhưng X1-7 dọa lại mạnh hơn. Nếu đối phương bắt Pháo, X7.3 chiếu bí. Nhờ vậy bạn có thêm thời gian. Hãy xét nước đáp tốt nhất là Tg4-5. Tướng không còn bảo vệ Xe nên P1.1 vừa cứu Pháo vừa đuổi Xe.',
  },
  'i07l3-02.x': {
    en: 'Your opponent threatens mate with R2+4. R3=6 checks and forces K4=5. Your other Chariot mates with R2=5.',
    vi: 'Đối phương dọa chiếu bí bằng X2.4. X3-6 chiếu buộc Tướng đi Tg4-5. Xe kia chiếu bí bằng X2-5.',
  },
  'i07l3-03.x': {
    en: 'R2=3 and R2+2 escape H6-8 and threaten mate on the back rank if your opponent takes your Horse. R2=4 attacks their Horse. After A4-5 takes yours, R4-1 takes theirs.',
    vi: 'X2-3 và X2.2 đều tránh M6/8 và dọa chiếu bí trên hàng cuối nếu đối phương bắt Mã. X2-4 đuổi Mã đối phương. Nếu đối phương bắt Mã bằng S4/5, bạn bắt Mã bằng X4/1.',
  },
  'i07l3-04.text': {
    en: 'Is your counter-threat fast enough? Your opponent threatens mate with R2=4. R9+1 attacks without check, so R2=4 still mates. Here you can defend directly. R9=6 or R7=6 guards the point where the Chariot would check.',
    vi: 'Bạn dọa lại có kịp không? Đối phương dọa chiếu bí bằng X2-4. X9.1 tấn công nhưng không chiếu nên đối phương vẫn chiếu bí bằng X2-4. Bạn có thể đỡ trực tiếp bằng X9-6 hoặc X7-6 để giữ điểm Xe định đến.',
  },
  'i07l3-05.tempt': {
    en: 'R8=6 checks, but the General escapes with K4=5.',
    vi: 'X8-6 chiếu, nhưng Tướng thoát bằng Tg4-5.',
  },
  'i07l3-05.x': {
    en: 'The Soldier threatens mate with P4+1. R8+1 checks and only E5-3 can block. R8=7 takes the Elephant with mate.',
    vi: 'Tốt dọa chiếu bí bằng B4.1. X8.1 chiếu, chỉ có T5/3 chặn được. X8-7 bắt Tượng và chiếu bí.',
  },
  'i07l3-06.tempt': {
    en: 'R9=8 attacks the Horse, but R8=4 mates first.',
    vi: 'X9-8 đuổi Mã, nhưng đối phương chiếu bí trước bằng X8-4.',
  },
  'i07l3-06.x': {
    en: 'Your opponent threatens mate with R8=4 and can take your Chariot with H2+1. R9+7 saves your Chariot with check. Once the General moves, A6+5 stops the mate.',
    vi: 'Đối phương dọa chiếu bí bằng X8-4 và dọa bắt Xe bằng M2.1. X9.7 vừa cứu Xe vừa chiếu. Khi Tướng đối phương đã đi, bạn đỡ đòn chiếu bí bằng S6.5.',
  },
  'i07l3-07.d5d0': {
    en: 'R4+5 attacks too slowly. C7+3 mates first.',
    vi: 'X4.5 quá chậm. Pháo chiếu bí trước bằng P7.3.',
  },
  'i07l3-07.e8f9': {
    en: 'A5-6 gives your General room, but R8=1 takes your Chariot.',
    vi: 'S5/6 mở lối cho Tướng, nhưng đối phương bắt Xe bằng X8-1.',
  },
  'i07l3-07.i8f8': {
    en: 'R9=6 gives your opponent time to mate with C7+3.',
    vi: 'Sau X9-6, đối phương kịp chiếu bí bằng P7.3.',
  },
  'i07l3-07.ok': {
    en: 'R4=3 puts your Chariot behind the Cannon. If C7+3 checks, your Chariot can take it on the back rank.',
    vi: 'X4-3 đưa Xe ra sau Pháo. Nếu Pháo chiếu P7.3, Xe có thể bắt Pháo trên hàng cuối.',
  },
  'i07l3-08.tempt': {
    en: 'R3=2 attacks a Chariot, but R1=4 mates first.',
    vi: 'X3-2 đuổi Xe, nhưng đối phương chiếu bí trước bằng X1-4.',
  },
  'i07l3-08.x': {
    en: 'Your opponent threatens mate with R1=4. After K6-1, your General can step to the middle when R1=4 checks. You can also check first with R3+8.',
    vi: 'Đối phương dọa chiếu bí bằng X1-4. Nếu lùi Tướng bằng Tg6/1, bạn có thể đưa Tướng vào lộ giữa khi Xe chiếu X1-4. Bạn cũng có thể chiếu trước bằng X3.8.',
  },
  'i07l3.title': {
    en: 'Counter-threats',
    vi: 'Dọa lại',
  },
  'i07l4-01.text': {
    en: 'The Horse threatens mate with H6+4. Several Chariot moves open an exit. Which one also holds up after the next check? R4+3 takes the Horse, but R4=6 takes your Chariot. Only R4+2 works. After H6+4 and your reply K5=4, your Chariot still stands in front of your General.',
    vi: 'Mã dọa chiếu bí bằng M6.4. Xe có nhiều cách mở lối cho Tướng. Cách nào giúp bạn đỡ được cả nước chiếu tiếp theo? X4.3 bắt Mã, nhưng đối phương bắt Xe bằng X4-6. Chỉ X4.2 mới đỡ được mà không thiệt quân. Sau M6.4, bạn đi Tg5-4 và Xe vẫn đứng trước mặt Tướng.',
  },
  'i07l4-02.x': {
    en: 'Eight Chariot moves let your General retreat after R2+4. Only R6=7 avoids losing material. From there your Chariot also shields your General from the next check along the back rank.',
    vi: 'Có tám nước đi Xe nhường chỗ cho Tướng lùi khi đối phương chiếu X2.4. Chỉ X6-7 mới tránh được thiệt quân vì từ đó Xe còn chắn được đường chiếu tiếp theo trên hàng cuối.',
  },
  'i07l4-03.x': {
    en: 'K5=4 protects the Advisor under attack from the Chariot. When R3-1 checks, that same Advisor can block with A4+5.',
    vi: 'Tg5-4 đưa Tướng sang bảo vệ Sĩ đang bị Xe đuổi. Khi Xe chiếu X3/1, chính Sĩ đó có thể ra chặn bằng S4.5.',
  },
  'i07l4-04.done': {
    en: 'You answered both threats and kept both Elephants.',
    vi: 'Bạn đã đỡ cả hai đòn dọa và giữ được cả hai Tượng.',
  },
  'i07l4-04.n1.reply': {
    en: 'The Chariot switches sides with R3=7 and now threatens R7+3 against your other Elephant.',
    vi: 'Xe chuyển sang cánh kia bằng X3-7 và dọa bắt Tượng còn lại bằng X7.3.',
  },
  'i07l4-04.tempt': {
    en: 'R6=8 gives your General room, but R3+3 still takes your Elephant with check.',
    vi: 'X6-8 mở lối cho Tướng, nhưng đối phương vẫn bắt Tượng và chiếu bằng X3.3.',
  },
  'i07l4-04.x': {
    en: 'Your opponent threatens to take an Elephant with mate by playing R3+3. After E7+9, that Elephant can return to take the Chariot. E3+5 prepares the same answer to R7+3 on the other side.',
    vi: 'Đối phương dọa bắt Tượng và chiếu bí bằng X3.3. Sau T7.9, Tượng có thể quay về bắt Xe. Bên cánh kia, T3.5 cũng chuẩn bị đỡ X7.3 theo cách đó.',
  },
  'i07l4-05.tempt': {
    en: 'E7+5 guards the threatened point but opens your back rank. R1+2 checks along it and mate follows.',
    vi: 'T7.5 giữ được điểm bị tấn công nhưng để hở hàng cuối. Đối phương chiếu ngang bằng X1.2 rồi chiếu bí.',
  },
  'i07l4-05.x': {
    en: 'Your opponent threatens R7+4, taking your Elephant with mate. After E3+5 or E3+1, it can return to take the Chariot. Your other Elephant shields the back rank. You can also check with R9+2 before moving the Elephant.',
    vi: 'Đối phương dọa bắt Tượng và chiếu bí bằng X7.4. Sau T3.5 hoặc T3.1, Tượng có thể quay về bắt Xe. Tượng kia vẫn chắn đường chiếu trên hàng cuối. Bạn cũng có thể chiếu X9.2 trước rồi đi Tượng.',
  },
  'i07l4-06.b3b7': {
    en: 'C2-4 uses an Advisor as a screen to attack the Chariot across the rank, but R3+1 still mates.',
    vi: 'P2/4 dùng Sĩ làm ngòi để đuổi Xe theo hàng ngang, nhưng đối phương vẫn chiếu bí bằng X3.1.',
  },
  'i07l4-06.b3g3': {
    en: 'After C2=7, R3=2 renews the mating threat. The Horse wins a Cannon.',
    vi: 'Sau P2-7, đối phương đi X3-2 dọa chiếu bí lần nữa rồi dùng Mã bắt Pháo.',
  },
  'i07l4-06.f9g9': {
    en: 'R6=7 offers an unprotected Chariot. R3+2 takes it.',
    vi: 'X6-7 đưa Xe đến chỗ không có quân bảo vệ. Đối phương bắt Xe bằng X3.2.',
  },
  'i07l4-06.ok': {
    en: 'C6=7 saves the Cannon from the Horse and puts it on the Chariot’s file, ready to take it after R3+1.',
    vi: 'P6-7 đưa Pháo thoát khỏi Mã và sang cùng lộ với Xe, sẵn sàng bắt Xe khi Xe chiếu X3.1.',
  },
  'i07l4-07.tempt': {
    en: 'R9-3 guards the mating point, but H2+1 takes your Chariot.',
    vi: 'X9/3 giữ điểm chiếu bí, nhưng Mã bắt Xe bằng M2.1.',
  },
  'i07l4-07.x': {
    en: 'Only R9-4 holds. When the Cannon checks with C2=4, your Chariot can then move between the Cannon and your General with R9=6.',
    vi: 'Chỉ X9/4 mới đỡ được mà không thiệt quân. Khi Pháo chiếu P2-4, Xe có thể đi X9-6 chắn giữa Pháo và Tướng bạn.',
  },
  'i07l4.title': {
    en: 'Choose the defence',
    vi: 'Chọn cách đỡ',
  },
  // ---------- end i07 ----------
} satisfies Record<string, Entry>;

export type MessageKey = keyof typeof messages;

export function hasMessage(key: string): key is MessageKey {
  return Object.hasOwn(messages, key);
}

/** Translate a key, filling {placeholders}. Unknown keys are returned as-is so gaps are visible. */
export function translate(lang: Language, key: string, vars?: Record<string, string | number>): string {
  const text = hasMessage(key) ? messages[key][lang] : key;
  return vars ? text.replace(/\{(\w+)\}/g, (m, name: string) => (name in vars ? String(vars[name]) : m)) : text;
}
