# i06 · Horse and Chariot mates and how to stop them

**Superseded.** This is the first draft and is kept as a record. The texts of i06 are in `src/i18n/messages.ts`; the names are decided in DECISIONS D19 and the glossary.

S3.6.b · English and Vietnamese copy draft for independent review. No wording is approved here. Proposed keys follow the i05 structure in [messages.ts](../../src/i18n/messages.ts) at `fe1cd46`.

## 1. Names and usage

Use [glossary §§2, 4–5](glossary.md) for piece names, pattern names and colour-neutral feedback. [Curriculum §i06](design/02-curriculum.md#i06--horse-and-chariot-mating-patterns-and-their-defence) gives the lesson order. The [migration map](design/05-migration.md) uses the older English Horse name in its `NAME` note.

| English | Tiếng Việt | Source, reason and conflicts |
| --- | --- | --- |
| Trough Horse | Ngọa tào mã | Glossary §4 **proposal**, also the S2.3 migration direction in [STATUS](STATUS.md). [Design §4 and i06](design/02-curriculum.md) and migration `NAME` say “Ngọa tào Horse”. Prefer the glossary draft throughout, pending review. Replace “Palcorner Horse” in `u8.desc`, `u8l1.title` and `u8l1.e1`. The same old label appears in the historical audit, migration inventory and [old plan](../PLAN.md). Keep the Vietnamese name. Replace “next to the palace corner” / “sát góc cung” with “beside the palace” / “bên cạnh cung”. Show the point on the card. |
| Two Chariots | Song xa | Glossary §4 and `u8l2.title` agree. The design’s “Two-Chariot” modifies “mate”. Use “two Chariots” / “hai Xe” for the pieces. The pair can work on a rank and a file too, despite `u8l2.e1`. |
| Chariot and Horse | Xe Mã phối hợp | Proposed pattern entry from `u8l3.title` and i06l3. `b03.title` and `u2.title` use “Xe và Mã” for the two pieces. Keep “phối hợp” for the pattern. `u8l3.e1` shows just one division of roles. See the exceptions in §5. |
| The General joins the attack | Tướng trợ chiến | Proposed lesson name from i06l4 and the Vietnamese `u8l4.title`. “Your General attacks” and `u8l4.p2` can suggest that the General must move or give check. It can help from its own palace. |
| Facing Generals | Lộ mặt Tướng | Glossary §4, `b02l2.title` and `theme.flying-general` agree. Name the rule separately from the lesson. The two Generals cannot face each other on the same file with no piece between them. `u8l4.e1` overstates the General’s reach. Use “đường dọc” as in i05, also called “cột” in b02 and “lộ” in file names. |
| quiet move | nước êm | Proposed entry following `u10l2.title` and the precise test in `u15l1.e1` and `pilot-i05-defence.test.ts`. No check and no capture. `i01.p.act` uses “nước đi êm”, `u8l4.x2` uses “nước đi Tướng êm”. Prefer “nước êm” and name the piece in the sentence. A capture without check does not qualify. |
| interposition · block the line | đưa quân vào giữa để chặn đường chiếu | Proposed entry for i06.m2. Use the verb “block” / “chặn” in play, as in i03. A piece goes between the Chariot and the General. Distinguish “block the Horse’s leg” / “cản chân Mã” (`b05l1-02.text`) and preparing a **later** block (`i05.r.block`). Against a Cannon one intervening piece can supply a screen. |
| exchange · trade pieces | đổi quân | Proposed entry following `b07l2.title`, `b07l3.title` and i04. “Trade” is the same idea. Reserve “even trade” / “đổi ngang” for equal value after recapture. A lone capture is “take” / “bắt” (also “ăn” in b07). An offer to trade need not be accepted. |

Keep “Horse’s leg” / “chân Mã” (b03). `u8l1.p2` says “jump” / “nhảy”, which can suggest jumping over a blocker. For `u8l1#4`, “discovered check” / “chiếu mở” fits `i03l1-01.text` and the glossary’s check definition. The glossary’s separate “discovered attack” entry describes a Chariot or Cannon. Spell out which piece moves and which checks here.

## 2. Unit, lessons and guided practice

| Key | English | Tiếng Việt |
| --- | --- | --- |
| `i06.title` | Horse and Chariot mates and how to stop them | Các thế chiếu bí bằng Mã, Xe và cách hóa giải |
| `i06.desc` | Learn four ways to give mate. Stop each attack one move early without losing material. | Học bốn cách chiếu bí. Hãy ngăn từng đòn tấn công trước một nước mà không bị thiệt quân. |
| `i06l1.title` | Trough Horse | Ngọa tào mã |
| `i06l2.title` | Two Chariots | Song xa |
| `i06l3.title` | Chariot and Horse | Xe Mã phối hợp |
| `i06l4.title` | The General joins the attack | Tướng trợ chiến |
| `i06l5.title` | Stop mate one move early | Ngăn chiếu bí trước một nước |

G2 and G1 only. Use the pattern prompts when every accepted line fits. “One” and “two” count the learner’s moves. Each suffix below follows `i06.p.` unless a full key is given.

| Suffix | English | Tiếng Việt |
| --- | --- | --- |
| `trough.mate1` | Use the Trough Horse pattern to mate in one move. | Dùng thế Ngọa tào mã để chiếu bí trong một nước. |
| `trough.mate2` | Use the Trough Horse pattern to mate in two moves. | Dùng thế Ngọa tào mã để chiếu bí trong hai nước. |
| `pair.mate1` | Use your two Chariots to mate in one move. | Dùng hai Xe để chiếu bí trong một nước. |
| `pair.mate2` | Use your two Chariots to mate in two moves. | Dùng hai Xe để chiếu bí trong hai nước. |
| `team.mate1` | Use your Chariot and Horse together to mate in one move. | Phối hợp Xe và Mã để chiếu bí trong một nước. |
| `team.mate2` | Use your Chariot and Horse together to mate in two moves. | Phối hợp Xe và Mã để chiếu bí trong hai nước. |
| `general.mate1` | Mate in one move with help from your General. | Chiếu bí trong một nước với sự hỗ trợ của Tướng bạn. |
| `general.mate2` | Mate in two moves with help from your General. | Chiếu bí trong hai nước với sự hỗ trợ của Tướng bạn. |
| `side.mate1` (lesson 1 variants) | Mate in one move. The Horse will check from beside the palace. | Hãy chiếu bí trong một nước. Mã sẽ chiếu từ bên cạnh cung. |
| `chariot.mate2` (lesson 3 exceptions) | Find a way for your Chariot to give mate in two moves. | Tìm cách dùng Xe chiếu bí trong hai nước. |
| `i05.p.stop` (reuse) | Your opponent threatens mate. Stop it one move early. | Đối phương dọa chiếu bí. Hãy ngăn trước một nước. |
| `stop.trough` | Your opponent threatens mate with the Trough Horse pattern. Stop it one move early. | Đối phương dọa chiếu bí bằng thế Ngọa tào mã. Hãy ngăn trước một nước. |
| `stop.pair` | Your opponent threatens mate with two Chariots. Stop it one move early. | Đối phương dọa chiếu bí bằng hai Xe. Hãy ngăn trước một nước. |
| `stop.team` | Your opponent threatens mate with a Chariot and a Horse. Stop it one move early. | Đối phương dọa chiếu bí bằng thế Xe Mã phối hợp. Hãy ngăn trước một nước. |
| `stop.general` | The enemy General cuts off an escape. Stop the mate one move early. | Tướng đối phương khóa một lối thoát. Hãy ngăn chiếu bí trước một nước. |
| `stop.safe` | Stop the mate without losing material. | Hãy ngăn chiếu bí mà không bị thiệt quân. |
| `answer` | You are in check. Find a safe reply. | Bạn đang bị chiếu. Hãy tìm cách đỡ an toàn. |

Use `stop.general` only if the file is already open. If it will open later, use `i05.p.stop`. Use `answer` only in check. Use `stop.safe` only when all accepted defences preserve material. A `defend` goal alone checks the mate horizon.

### Hints on request

| Key | English | Tiếng Việt |
| --- | --- | --- |
| `i06.h.trough` | Look beside the palace. Is anything blocking the Horse’s leg? | Hãy nhìn bên cạnh cung. Có quân nào đang cản chân Mã không? |
| `i06.h.pair` | If one Chariot checks, which escape can the other cut off? | Nếu một Xe chiếu, Xe kia có thể khóa lối thoát nào? |
| `i06.h.team` | Which points does the Horse cover? Now look along the Chariot’s lines. | Mã khống chế những điểm nào? Hãy nhìn tiếp các đường ngang và dọc của Xe. |
| `i06.h.general` | Which step would leave the two Generals facing each other on an open file? | Bước đi nào sẽ khiến hai Tướng đối mặt trên một đường dọc trống? |
| `i06.h.quiet` | Can you close an escape without giving check or taking a piece? | Bạn có thể khóa một lối thoát mà không chiếu hay bắt quân không? |
| `i06.h.stop` | Imagine the next check. Can you block it or trade off an attacker in time? | Hãy hình dung nước chiếu tiếp theo. Bạn có kịp chặn đường chiếu hoặc đổi quân để loại một quân tấn công không? |
| `i06.h.safe` | After you stop the attack, what can your opponent take? | Sau khi bạn ngăn được đòn tấn công, đối phương có thể bắt quân nào? |

Use `quiet` for an escape-closing setup and `stop` for a real block or trade. For other defences reuse `i05.h.stop` (“Imagine your opponent’s next check and look for a way to answer it in time.” / “Hãy hình dung nước chiếu tiếp theo của đối phương và tìm cách đỡ kịp thời.”). Derive any piece and move hints from the verified item.

## 3. Neutral prompts

No motif, piece, opposing threat, hint or highlight. Match the side to move. Use the first two rows for fully unannounced tasks, including mixed i05/i06 transfer and checks under [assessment §4.2](design/03-assessment.md#42-item-design-rules-no-motif-leaks). For a multiple choice with the same requirement use the next two rows.

| Key | English | Tiếng Việt |
| --- | --- | --- |
| `a03.n.red` | Red to move. Play the best move. | Đỏ đi. Hãy đi nước tốt nhất. |
| `a03.n.black` | Black to move. Play the best move. | Đen đi. Hãy đi nước tốt nhất. |
| `i06.n.pick.red` | Red to move. Which move is best? | Đỏ đi. Nước nào tốt nhất? |
| `i06.n.pick.black` | Black to move. Which move is best? | Đen đi. Nước nào tốt nhất? |
| `i05.n.def.red` | Red to move. Find a safe move that keeps your material. | Đỏ đi. Tìm nước đi an toàn mà không bị thiệt quân. |
| `i05.n.def.black` | Black to move. Find a safe move that keeps your material. | Đen đi. Tìm nước đi an toàn mà không bị thiệt quân. |
| `i05.n.mate1.red` | Red to move. Checkmate in one move. | Đỏ đi. Chiếu bí trong một nước. |
| `i05.n.mate1.black` | Black to move. Checkmate in one move. | Đen đi. Chiếu bí trong một nước. |
| `i03.n.mate.red` | Red to move. Checkmate in two moves. | Đỏ đi. Hãy chiếu bí trong hai nước. |
| `i03.n.mate.black` | Black to move. Checkmate in two moves. | Đen đi. Hãy chiếu bí trong hai nước. |
| `i05.n.which.red` | Red to move. Which move is checkmate? | Đỏ đi. Nước nào chiếu bí? |
| `i05.n.which.black` | Black to move. Which move is checkmate? | Đen đi. Nước nào chiếu bí? |

**Review point.** The [i05 pool](../../src/content/assessment/i05-check.json) uses the last eight keys to state a goal. Reuse them in independent practice where that goal is given and graded. The mate prompts reveal that a tactic exists, which §4.2 explicitly withholds in assessment. Keep them out of fully blind prompts. `i05.n.answer.black` and `i03.n.answer.black` announce check, and the latter asks only about legality. Neither suits a hidden threat.

## 4. Shared feedback and decision reasons

Use [curriculum §7](design/02-curriculum.md#7-feedback-requirements-all-units-proposal). These are the three shared fields under `i06.fb.`. The `key` field describes the reply that fails at the **finish**. For a combination, write the actual intervening reply and finish in the item’s `.x`. For a defence, give the threatened continuation and show how this move answers it. Use a separate explanation for each distinct mechanism.

| Suffix | English | Tiếng Việt |
| --- | --- | --- |
| `trough.purpose` | Your Horse checks from beside the palace. Its leg is clear. | Mã của bạn chiếu từ bên cạnh cung. Chân Mã không bị cản. |
| `trough.key` | Your opponent cannot block the Horse’s leg or move the General to safety. | Đối phương không thể cản chân Mã hay đưa Tướng đến chỗ an toàn. |
| `trough.error` | Check the Horse’s leg and each escape point before you count on mate. | Trước khi kết luận là chiếu bí, hãy xem chân Mã và từng lối thoát của Tướng. |
| `pair.purpose` | One Chariot checks. The other cuts off an escape. | Một Xe chiếu. Xe kia khóa một lối thoát. |
| `pair.key` | The General cannot step off the line of check, and no piece can block the check. | Tướng không thể bước ra khỏi đường chiếu, cũng không có quân nào chặn được nước chiếu. |
| `pair.error` | A check can leave an escape. Look at the next rank and the next file too. | Một nước chiếu vẫn có thể để hở lối thoát. Hãy xét cả hàng ngang và đường dọc kế bên. |
| `team.purpose` | Your Chariot and Horse work together to trap the General. | Xe và Mã của bạn phối hợp vây Tướng. |
| `team.key` | The General has no escape. Your opponent cannot take the piece giving check. | Tướng không còn lối thoát. Đối phương không thể bắt quân đang chiếu. |
| `team.error` | Look at both pieces. Which one can check, and where can the General go next? | Hãy xét cả hai quân. Quân nào có thể chiếu và sau đó Tướng có thể đi đâu? |
| `general.purpose` | Your General cuts off an escape along an open file. | Tướng của bạn khóa một lối thoát nhờ đường dọc trống. |
| `general.key` | A step onto that file would leave the two Generals facing each other. | Nếu bước vào đường dọc đó thì hai Tướng sẽ đối mặt. |
| `general.error` | Look again at the file. Would any piece still stand between the two Generals? | Hãy nhìn lại đường dọc đó. Liệu còn quân nào đứng giữa hai Tướng không? |
| `stop.purpose` | You stop the attack before your opponent can give mate. | Bạn ngăn được đòn tấn công trước khi đối phương kịp chiếu bí. |
| `stop.key` | Your opponent can no longer force mate in the next two moves. You keep your material. | Đối phương không còn cách ép chiếu bí trong hai nước tới. Bạn cũng không bị thiệt quân. |
| `stop.error` | After your move, can your opponent still give mate or win material? | Sau nước đi của bạn, đối phương còn có thể chiếu bí hoặc thắng quân không? |
| `stop.key1` | Your opponent can no longer mate in one move. | Đối phương không còn cách chiếu bí trong một nước. |

**Scope.** Check all accepted moves and replies, including alternatives to the displayed line. Use `trough` only for a Horse check with a clear leg, `pair` for a checking Chariot with the other covering an exit, `team` for real cooperation (which may start on move one), `general` for a prohibited step onto an open file. For a mate with a second simultaneous check, verify that even a partial block or capture is impossible before using the corresponding `key`. Use `stop.key` only with both the two-move and material checks. Use `stop.key1` if only immediate mate was tested. For a checked position give a specific reply to the check.

**Misconceptions.** Each needs a tagged `learn` card and matching wrong answers. These lines introduce the idea. Follow with the verified moves and the actual reply on the card.

| Tag and use | English | Tiếng Việt |
| --- | --- | --- |
| `i06.m1` card | A quiet move gives no check and takes no piece. Here it closes an escape. Whatever your opponent plays, you can mate next move. | Nước êm không chiếu, cũng không bắt quân. Ở đây nước êm khóa một lối thoát. Dù đối phương đi nước nào, bạn cũng có thể chiếu bí ngay nước sau. |
| `i06.m1` error after a failed check | Your check lets the General escape. | Nước chiếu của bạn để Tướng đối phương thoát. |
| `i06.m2` card, block | Your General can stay where it is. Another piece can block the Chariot’s line without costing you material. | Tướng của bạn có thể đứng yên. Bạn có thể dùng quân khác chặn đường Xe mà không bị thiệt quân. |
| `i06.m2` card, exchange | Your General can stay where it is. After the exchange, your opponent has one fewer attacker and you lose no material. | Tướng của bạn có thể đứng yên. Sau khi đổi quân, đối phương mất một quân tấn công còn bạn không bị thiệt quân. |
| `i06.m2` error after a General move allowing mate | Your General moves away, but your opponent can still give mate. | Bạn đã dời Tướng, nhưng đối phương vẫn có thể chiếu bí. |

For `m1` see the checked example in §5. For `m2` **engine check needed** on a new defence. Show the failing General move and the interposition or exchange that holds. If the General move loses only material, use the actual loss instead. Never assume every check or General move fails.

### Decision table

Reuse the exact [i05 reasons](../../src/i18n/messages.ts) below when the condition holds. **Engine check needed for each new row**, including material after recapture and other mating lines. A method label alone cannot establish the outcome.

| Key and condition | English | Tiếng Việt |
| --- | --- | --- |
| `i05.r.block` · later reply by another piece | You can now use another piece to answer the check. | Giờ bạn có thể dùng quân khác để đỡ nước chiếu. |
| `i05.r.check` · check now, no forced mate against you within two | You check first. Your opponent must reply and cannot force mate in the next two moves. | Bạn chiếu trước. Đối phương phải đỡ và không thể ép chiếu bí trong hai nước tới. |
| `i05.r.exit` · flight point available | Your General now has a point to escape to. | Giờ Tướng bạn có một điểm để thoát. |
| `i05.r.guard` · incoming checker can be taken | You can take the attacking piece when it arrives to give check. | Bạn có thể bắt quân tấn công khi nó đến chiếu. |
| `i05.r.stop` · original move no longer legal | Your opponent can no longer play the mating move. | Đối phương không còn đi được nước chiếu bí đó. |
| `i05.r.mate` · immediate checkmate available | Your opponent can mate in one move. | Đối phương có thể chiếu bí trong một nước. |
| `i05.r.mate2` · shortest forced checkmate in two | Your opponent can force mate in two moves. | Đối phương có thể ép chiếu bí trong hai nước. |
| `i05.r.loses` · immediate mate prevented at a material cost | You stop the immediate mate but lose material. | Bạn tránh được nước chiếu bí trước mắt nhưng bị thiệt quân. |
| `i06.r.interpose` · block now | You put a piece between the Chariot and your General. | Bạn đưa một quân vào giữa Xe đối phương và Tướng của bạn. |
| `i06.r.leg` · relevant leg blocked now | You block the Horse’s leg, so it cannot give that check. | Bạn cản chân Mã nên Mã không thể chiếu theo cách đó. |
| `i06.r.exchange` · verified even exchange | You trade off an attacker without losing material. | Bạn đổi quân để loại một quân tấn công mà không bị thiệt quân. |
| `i06.r.capture` · attacker taken now | You take the attacker before it can give check. | Bạn bắt quân tấn công trước khi quân đó kịp chiếu. |
| `i06.r.file` · intervening piece makes an escape legal | A piece now stands between the two Generals when your General steps onto that file. | Giờ nếu Tướng bạn bước vào đường dọc đó thì sẽ có một quân đứng giữa hai Tướng. |
| `i06.r.dubious` · only if the threat is stopped but a piece loses its guard | You stop the mate but leave a piece unguarded. | Bạn ngăn được đòn chiếu bí nhưng để một quân không được bảo vệ. |

Write a reason for **every** `dubious` row that says what it achieves and overlooks. Name the exposed piece in an item-specific version when possible. `i05.r.trade`, `i05.r.capture` and `i05.r.screen` are absent from the message catalogue. A Horse leg block and a Cannon screen need different explanations.

**Delivery.** After a refutable mistake show the refutation on the board, then one sentence on its cause. Give each G1/G0 `decision` or `line` a specific `temptingAlternative` with a rejected move and a verified refutation. Follow i05 for G1/G0 combinations too. Keep accepted moves out of all G1/G0/TR wrong-answer text in both languages, including implied instructions that give the solution away. In assessment, show feedback only after the answer.

## 5. Legacy cards and explanations

Source [08-horse-and-chariot-mates.json](../../src/content/lessons/08-horse-and-chariot-mates.json), zero-based exercise numbers. The four learn cards show Black already mated. Each practice row needs its own `.x`. The paired lines below give English then Vietnamese notation, with the actual reply in the middle. They are editorial references for the stored line. Describe an example reply as “after” / “sau”, reserving “must” / “buộc phải” for a sole legal answer.

**Checked locally at `fe1cd46`.** Replayed all 18 solutions with `isLegalMove` and `makeMove`, checked all 22 final boards with `gameStatus`, and formatted each ply with `formatMove`. Each practice position has one winning first move at its stated depth. None of the 11 combinations has mate in one. Enumerated legal replies after each stored first move and checked for actual checkmate after each possible finish. A forced win alone can include stalemate. Examined palace exits with the old General point vacated and checked the open files. The counts below are legal replies to the first move, including the reply shown.

### Card drafts for these four diagrams only

| Legacy reference | English | Tiếng Việt |
| --- | --- | --- |
| `u8l1.e1` | In the Trough Horse pattern, the Horse checks from beside the palace. Here the Soldier covers the point in front of the black General and one side. On the other side the two Generals would face each other. | Trong thế Ngọa tào mã, Mã chiếu từ bên cạnh cung. Ở đây Tốt khống chế điểm ngay trước Tướng đen và một bên. Nếu Tướng đen đi sang bên kia thì hai Tướng sẽ đối mặt. |
| `u8l2.e1` | Here the two Chariots cover two ranks. One checks along the back rank and covers both sides. The other stops the General from stepping forward. | Trong thế Song xa này, hai Xe khống chế hai hàng ngang. Một Xe chiếu ngang ở hàng cuối và khóa cả hai bên. Xe kia không cho Tướng tiến lên. |
| `u8l3.e1` | Here the Chariot checks along the file. The General cannot move forward or back. The Horse covers the only side exit. | Ở đây Xe chiếu theo đường dọc. Tướng không thể tiến hay lùi. Mã khóa lối thoát duy nhất sang ngang. |
| `u8l4.e1` | The Chariot checks along the file. Can the black General step to the side? No. The two Generals would face each other with no piece between them. | Xe chiếu theo đường dọc. Tướng đen có thể đi ngang không? Không. Nếu đi ngang thì hai Tướng sẽ đối mặt mà không có quân nào ở giữa. |

### u8l1 → i06l1 · Trough Horse

`NAME` affects the English title and card. `p1` assumes a Horse finish, `p2` misses what the Chariot clears, and `p3` gives away the blocked leg. Reserve that clue for guidance. `x1` hides three different ways to close the exits and omits the setup in #5.

| Item | Stored line (en · vi) | Correction and required detail |
| --- | --- | --- |
| #0 `e1` | Card | Remove the corner description in both languages. The Horse checks beside the palace. The Soldier covers the forward point and one side. Stepping to the other side would face the red General. |
| #1 `x1` | `H8-7` · `M8/7` | The General is in a corner. One Soldier covers both exits. No second partner is needed to explain them. |
| #2 `x1` | `H4+3` · `M4.3` | The Chariot covers the forward point and one side. The other side would face your General. |
| #3 `x1` | `H1-3` · `M1/3` | The General is in the opposite corner from #1. One Chariot covers both exits. |
| #4 `x2` | `R6=4` · `X6-4` | The Chariot clears the Horse’s leg. The stationary Horse gives discovered check. The Chariot covers **two** exits, forward and to one side. The remaining step would face your General. |
| #5 `x1` | `R4=6 P8=7 H1-3` · `X4-6 B8-7 M1/3` | The quiet Chariot move clears the leg the Horse will need **after it arrives** and opens your General’s file. The Chariot covers the forward point and one side. The Horse mates after any of three replies, including the Soldier move shown. |

**Name review needed.** In #0, #2, #4 and #5 the checking Horse is beside the middle rank of the palace. In #1 and #3 it is level with the front rank and checks a cornered General. The glossary does not settle the scope of the named pattern. Use `side.mate1` for those two until reviewed. Engine legality cannot decide the name.

### u8l2 → i06l2 · Two Chariots

Keep `p1`’s idea for guided work. `x1` skips the General’s answer. `x2` calls both setups a wall “behind” the General, which misses the new side coverage in #3 and reverses the direction in #4.

| Item | Stored line (en · vi) | Correction and required detail |
| --- | --- | --- |
| #0 `e1` | Card | “Trapped between them” / “bị kẹp giữa hai Xe” is misleading. The General stands on the checking rank. One Chariot checks along the back rank and covers both sides. The other stops the step forward. Say “here” because the lines can differ. |
| #1 `x1` | `R1+1 K5-1 R2+3` · `X1.1 Tg5/1 X2.3` | The first Chariot checks and then guards the rank it checks on. After the retreat the second mates on the back rank. There are two replies. If the General advances with `K5+1` / `Tg5.1`, the finish changes to `R2=5` / `X2-5` along the file. Match the line shown. |
| #2 `x1` | `R3+3 K5-1 R7+2` · `X3.3 Tg5/1 X7.2` | The second Chariot already covers the forward step. The first check forces the retreat. The second Chariot mates on the back rank while the first bars the return. |
| #3 `x2` | `R9=4 P1+1 R7=5` · `X9-4 B1.1 X7-5` | The first Chariot already covers the rank behind the General. Its quiet move also closes a side exit. The other side would face your General. After the Soldier reply the second Chariot mates along the file. All four replies allow that finish. |
| #4 `x2` | `-R+1 P3+1 +R=3` · `Xs.1 B3.1 Xt-3` | The rear Chariot quietly cuts off the step **forward**. After the Soldier reply the front Chariot takes the Horse and checks along the back rank. All eight replies allow that finish. Keep the front/rear markers. |

**Worked `i06.m1` contrast for #3.** Use the failed check only as post-answer feedback. A separate tagged learn card needs its own checked position if this item stays in practice.

| Use | English | Tiếng Việt |
| --- | --- | --- |
| `.tempt` | R9-1 takes the Elephant with check, but the General escapes with K5-1. | X9/1 bắt Tượng và chiếu, nhưng Tướng thoát bằng Tg5/1. |
| `.x` | R9=4 closes a side exit without giving check. A step to the other side would face your General. After P1+1, R7=5 gives mate along the file. | X9-4 khóa một lối thoát sang bên mà không chiếu. Nếu đi sang bên kia thì hai Tướng sẽ đối mặt. Sau B1.1, X7-5 chiếu bí theo đường dọc. |

### u8l3 → i06l3 · Chariot and Horse

`p1` and `x1` assume cooperation on every board. Use `team` for #1–2 only. In #3–4 the same first move still forces mate in two when the red Horse is removed in a diagnostic replay. The Horse covers no General exit in either stored finish. Keep the legacy positions per migration and present these as contrasts, pending content review. Use `chariot.mate2` or a neutral prompt and `general` feedback where the open file matters. Do not count them as evidence of Horse cooperation.

| Item | Stored line (en · vi) | Correction and required detail |
| --- | --- | --- |
| #0 `e1` | Card | The old division of work suits this board only. Here the Chariot checks along the file and covers both steps along it. The Horse guards the **one** side exit. |
| #1 `x1` | `H3-2 K6=5 R6-1` · `M3/2 Tg6-5 X6/1` | The Horse check forces the General sideways. The Chariot then checks along the rank. The General’s own Elephant and Chariot block the forward and backward steps. Taking the checking Chariot would expose the two Generals. The Horse also covers the return point, already on the checking line. |
| #2 `x1` | `H9+7 P8+1 H7+5` · `M9.7 B8.1 M7.5` | The Horse moves twice, first quietly, then to give mate. The stationary Chariot covers the side and back exits. An Advisor occupies the forward point. All ten replies allow the stored finish. Four Cannon replies also allow `H7+6` / `M7.6`. Avoid a unique-finish claim. |
| #3 `x1` | `R8=1 P1=2 R1=4` · `X8-1 B1-2 X1-4` | The Chariot first takes the enemy Chariot without check. It then mates along the file. A sideways step would face your General. The Horse guards the Chariot at the finish. Checking first with `R8=4` / `X8-4` would let the enemy Chariot take it with `R9=6` / `X9-6`. Ten replies allow the stored finish. |
| #4 `x1` | `R8=6 R8=4 R6+1` · `X8-6 X8-4 X6.1` | The Chariot checks. The only reply puts the enemy Chariot in the way. Taking that blocker gives mate. The open General file rules out the side step. The distant Horse plays no part in the finish. |

### u8l4 → i06l4 · The General joins the attack

Replace `p1` and `p2` with the support wording. `x1` names Black and leaves out the checking piece and other exits. `x2` recognizes a quiet move but omits the reply and finish. Only #5 moves the attacking General.

| Item | Stored line (en · vi) | Correction and required detail |
| --- | --- | --- |
| #0 `e1` | Card | Limit the rule to a step that would leave no piece between the Generals. The Chariot checks along the file and covers both steps along it. The only side step would face the red General. Avoid “controls its whole file” / “khống chế cả đường dọc”. |
| #1 `x1` | `R9=5` · `X9-5` | The Chariot checks on the central file. The Horse covers one side and a step to the other would face your General. |
| #2 `x1` | `R7=4` · `X7-4` | The cornered General cannot retreat along the Chariot’s checking file. Stepping sideways would face your General. |
| #3 `x1` | `R1=6` · `X1-6` | The Chariot checks along the file. An Advisor also occupies the point behind the General. The side step would face your General. |
| #4 `x1` | `R5=6 K6-1 R6=4` · `X5-6 Tg6/1 X6-4` | The Chariot takes the Advisor and clears your General’s file. This capture gives no check. The only legal reply is a retreat. The Chariot then mates along the new file with the side exit barred by the Generals rule. |
| #5 `x2` | `K6=5 K6-1 R8=4` · `Tg6-5 Tg6/1 X8-4` | Your General quietly takes the central file and closes the side exit. The retreat shown is one of three replies. The same Chariot check mates after all three. |

**Before implementation.** Review the English name, the two Horse variants, the two lesson 3 contrasts and the prompt policy above. Migration marks all 18 practice rows `FB` and `LEAK`. Keep them out of assessment. `BLK` candidates are u8l2 #1–2, u8l3 #1–2 and u8l4 #1–3. A colour twin is new practice with its own id, `derivedFrom`, notation and verification. **Engine check still needed** for new boards, colour swaps, changed lines, final tempting moves and all defence claims. Check every accepted answer, the actual reply shown, mate depth and material. Mix i05 patterns in unannounced transfer for both colours and keep at least a third of each unit check for defence. Send final bilingual wording for separate review.
