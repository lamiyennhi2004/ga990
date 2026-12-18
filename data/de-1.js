/* Đề Reading số 1: 100 câu tự soạn theo dạng đề TOEIC, không phải đề của ETS.
   Mỗi dòng: câu hỏi | đáp án đúng | 3 đáp án sai | giải thích | từ vựng (từ=nghĩa; từ=nghĩa). Đáp án đúng luôn đứng đầu, app tự xáo trộn. */
(()=>{
const S=window.TOEIC_SETS,voc=s=>(s||'').split(';').filter(Boolean).map(x=>x.split('=').map(y=>y.trim()));let n=101;
const qs=s=>s.trim().split('\n').map(l=>{const a=l.split('|');return{q:a[0],o:a.slice(1,5),e:a[5],v:voc(a[6]),fix:a[1][0]=='['}});
const add=(part,o,s)=>{const q=qs(s);S.push({part,id:'d1q'+n,n,test:1,...o,qs:q});n+=q.length};

`Từ loại|The new filing system has made it much easier to locate documents _____.|quickly|quick|quicken|quickness|Bổ nghĩa cho động từ “locate” cần trạng từ: quickly.|locate=xác định vị trí; document=tài liệu
Đại từ|Mr. Dang asked the interns to introduce _____ at the start of the meeting.|themselves|they|their|theirs|Chủ thể và đối tượng là cùng một nhóm người nên dùng đại từ phản thân: introduce themselves = tự giới thiệu.|intern=thực tập sinh; introduce=giới thiệu
Giới từ|The shuttle bus to the airport leaves _____ the hotel's main entrance every thirty minutes.|from|of|among|into|Leave from + nơi chốn = khởi hành từ đâu.|shuttle bus=xe đưa đón; entrance=lối vào
Thì và dạng động từ|The Lotus Garden restaurant _____ its tenth anniversary next Saturday.|will celebrate|celebrated|has celebrated|celebrating|“Next Saturday” chỉ tương lai nên dùng will celebrate.|anniversary=ngày kỷ niệm; celebrate=ăn mừng
Từ vựng|Guests may _____ their room keys at the front desk at any time before noon.|return|reply|remain|refer|Return a key = trả chìa khóa. Reply và refer đều cần “to”.|front desk=quầy lễ tân; return=trả lại
Từ loại|The architect's _____ for the library includes a rooftop garden.|design|designed|designer|designing|Sau sở hữu cách cần danh từ; bản thiết kế là design, còn designer chỉ người.|architect=kiến trúc sư; rooftop=sân thượng
Liên từ|_____ the conference room is being painted, the team will meet in the cafeteria.|While|During|Despite|Due to|Sau chỗ trống là một mệnh đề nên cần liên từ: while. Ba từ còn lại đi với cụm danh từ.|cafeteria=nhà ăn; conference room=phòng họp
Từ vựng|Our technicians are trained to solve most printer problems within one hour of _____ a call.|receiving|deciding|arriving|attending|Receive a call = nhận cuộc gọi.|technician=kỹ thuật viên; solve=giải quyết
Từ loại|Employees who work on weekends are paid at a _____ rate.|higher|highly|height|heighten|Trước danh từ “rate” cần tính từ; ngụ ý so với ngày thường nên dùng higher.|rate=mức giá, mức lương; weekend=cuối tuần
Thì và dạng động từ|All luggage must be clearly _____ with the passenger's name and telephone number.|labeled|label|labeling|labels|Sau “must be” ở dạng bị động cần V3: be labeled = được dán nhãn.|luggage=hành lý; passenger=hành khách
Giới từ|Ms. Romero has worked in the hospitality industry _____ more than fifteen years.|for|since|by|until|For + khoảng thời gian; since + mốc thời gian.|hospitality=ngành nhà hàng khách sạn; industry=ngành
Từ vựng|Because of heavy traffic, the delivery truck arrived at the warehouse two hours _____.|late|lately|last|latter|Late = trễ, dùng sau khoảng thời gian. Lately nghĩa là “dạo gần đây”.|traffic=giao thông; warehouse=nhà kho
Từ loại|The committee praised the _____ of the volunteers who organized the charity run.|dedication|dedicate|dedicated|dedicating|Giữa “the” và “of” cần danh từ: dedication = sự tận tâm.|committee=ủy ban; volunteer=tình nguyện viên
Liên từ|The store will exchange the item _____ you present the original receipt.|as long as|in spite of|as well as|in front of|As long as + mệnh đề = miễn là.|exchange=đổi hàng; original receipt=hóa đơn gốc
Đại từ|The company plans to renovate two of its hotels, both of _____ were built in the 1980s.|which|that|whom|them|Sau giới từ và thay cho vật phải dùng which; them không nối được hai mệnh đề.|renovate=cải tạo; hotel=khách sạn
Từ vựng|The marketing director _____ that the campaign be launched before the holiday season.|recommended|reminded|invited|informed|Recommend that + chủ ngữ + động từ nguyên mẫu (be launched). Ba động từ còn lại cần tân ngữ chỉ người.|campaign=chiến dịch; launch=khởi động, ra mắt
Từ loại|Sales of electric bicycles have grown _____ since the city opened its new bike lanes.|steadily|steady|steadiness|steadied|Bổ nghĩa cho động từ “have grown” cần trạng từ: steadily = đều đặn.|bike lane=làn xe đạp; steadily=đều đặn
Thì và dạng động từ|Had we known about the road closure, we _____ a different route.|would have taken|will take|have taken|would take|Đảo ngữ của câu điều kiện loại 3: Had + S + V3, S + would have + V3.|road closure=đóng đường; route=tuyến đường
Giới từ|The training manual is available online _____ no additional cost.|at|with|on|by|At no cost = miễn phí, là cụm cố định.|training manual=tài liệu đào tạo; additional=thêm
Từ vựng|Applicants are asked to submit a résumé along with two letters of _____.|recommendation|occupation|destination|combination|Letter of recommendation = thư giới thiệu.|applicant=người nộp đơn; résumé=sơ yếu lý lịch
Từ loại|The museum's newest exhibit offers an _____ look at life in ancient Egypt.|informative|inform|information|informatively|Giữa “an” và danh từ “look” cần tính từ: informative = nhiều thông tin.|exhibit=triển lãm; ancient=cổ đại
Liên từ|Neither the manager _____ the assistant manager was aware of the schedule change.|nor|or|and|but|Cặp liên từ neither … nor … = không … cũng không ….|be aware of=biết về; assistant=trợ lý
Từ vựng|The hotel can _____ up to 300 guests for weddings and business events.|accommodate|accompany|accomplish|accumulate|Accommodate = có đủ chỗ cho. Accompany là đi cùng, accomplish là hoàn thành.|accommodate=có đủ chỗ cho; up to=tối đa
Thì và dạng động từ|Customers _____ in joining the loyalty program should speak with a cashier.|interested|interest|interesting|interests|Rút gọn mệnh đề quan hệ “who are interested in”; người cảm thấy quan tâm dùng đuôi -ed.|loyalty program=chương trình khách hàng thân thiết; cashier=thu ngân
Giới từ|The factory tour is open to the public _____ for the month of August.|except|without|unless|besides|Except for = ngoại trừ.|factory=nhà máy; the public=công chúng
Từ loại|Please handle the laboratory equipment with _____.|care|careful|carefully|caring|Sau giới từ “with” cần danh từ: with care = cẩn thận.|laboratory=phòng thí nghiệm; equipment=thiết bị
Từ vựng|The software update is intended to _____ the time needed to process orders.|reduce|refuse|replace|release|Reduce the time = rút ngắn thời gian, đúng mục đích của bản cập nhật.|process=xử lý; reduce=giảm
Đại từ|Ms. Lindqvist's proposal was more detailed than _____ of the other consultants.|those|that|them|this|Thay cho danh từ số nhiều “proposals” và có “of” theo sau: those of.|proposal=đề xuất; consultant=tư vấn viên
Thì và dạng động từ|By the end of this year, the company _____ more than fifty new stores across Asia.|will have opened|opens|has opened|opened|By + mốc tương lai đi với tương lai hoàn thành: will have + V3.|across=khắp; store=cửa hàng
Từ vựng|Visitors must obtain written _____ before taking photographs inside the factory.|permission|commission|admission|mission|Written permission = sự cho phép bằng văn bản. Admission là quyền vào cửa.|obtain=có được; permission=sự cho phép`.split('\n').forEach(l=>{const i=l.indexOf('|');add(5,{tag:l.slice(0,i)},l.slice(i+1))});

add(6,{text:[`To: All tenants, Maple Court Building
From: Building Management
Subject: Water service interruption

Please note that the water supply to Maple Court will be turned off on Thursday, 9 June, from 9:00 A.M. to 1:00 P.M. _(131)_ this time, workers will replace several old pipes on the ground floor.

We recommend that you store some water in advance _(132)_ you will be at home that morning. _(133)_ It should become clear again after a minute or two.

We are sorry for the trouble and appreciate your _(134)_.`]},
`(131)|During|While|When|Since|Trước cụm danh từ “this time” cần giới từ: during.|interruption=sự gián đoạn; replace=thay thế
(132)|if|so|but|than|Chỉ ai ở nhà mới cần trữ nước, tức là một điều kiện: if.|in advance=trước; recommend=khuyên
(133)|When service returns, the water may look cloudy.|The rent is due on the first of each month.|Our office has moved to the second floor.|The pipes were installed by a local company.|Câu sau nói “It should become clear again”, vậy câu cần điền phải nhắc nước bị đục.|cloudy=đục; rent=tiền thuê nhà
(134)|patience|patient|patiently|patients|Sau tính từ sở hữu “your” cần danh từ: patience = sự kiên nhẫn. Patients là bệnh nhân.|appreciate=cảm kích; patience=sự kiên nhẫn`);
add(6,{text:[`Dear Ms. Whitfield,

Thank you for your order of twelve oak chairs. _(135)_, the chairs you selected are temporarily out of stock because demand has been unusually high this spring.

We expect a new shipment on 20 April and _(136)_ your order on the same day. _(137)_ If you would rather not wait, we can offer you a similar model in walnut at the same price.

Please let us know which option you _(138)_. You can reach me directly at 555-0142.

Sincerely,
Owen Pratt
Harbor Furniture`]},
`(135)|Unfortunately|Similarly|Therefore|For example|Câu báo tin không vui là hết hàng: Unfortunately.|out of stock=hết hàng; temporarily=tạm thời
(136)|will send|sent|have sent|were sending|Hàng về ngày 20/4 trong tương lai nên việc gửi cũng ở tương lai.|shipment=lô hàng; expect=dự kiến
(137)|You will not be charged until the chairs leave our warehouse.|We are hiring two new drivers.|Oak trees can live for hundreds of years.|Thank you for visiting our showroom last week.|Đoạn đang nói về đơn hàng phải chờ, nên thông tin chưa bị tính tiền là mạch lạc nhất.|charge=tính tiền; showroom=phòng trưng bày
(138)|prefer|preferable|preference|preferring|Mệnh đề “which option you ___” thiếu động từ chính: prefer.|option=lựa chọn; prefer=thích hơn`);
add(6,{text:[`Riverside Cooking School Expands

PORTLAND (May 3)—Riverside Cooking School will open a second location on Garrison Street this summer. The school, _(139)_ was founded by chef Lena Ortiz, has offered evening classes since 2015.

"We have had a waiting list for nearly every course," said Ms. Ortiz. "The new space will allow us to _(140)_ twice as many students." _(141)_ One will be used for baking, and the other for general cooking.

Registration for fall classes begins on August 1. Because seats are _(142)_, interested students are advised to sign up early.`]},
`(139)|which|who|where|what|Mệnh đề quan hệ giữa hai dấu phẩy, thay cho trường học (vật): which.|found=thành lập; location=địa điểm
(140)|serve|avoid|borrow|compare|Không gian mới giúp phục vụ gấp đôi học viên: serve.|waiting list=danh sách chờ; allow=cho phép
(141)|The building includes two modern kitchens.|Ms. Ortiz grew up in a small town.|The school's Web site is easy to use.|Parking on Garrison Street is free on Sundays.|Câu sau viết “One… and the other…”, nên câu cần điền phải nhắc hai thứ: hai gian bếp.|include=bao gồm; modern=hiện đại
(142)|limited|limit|limitless|limiting|Vì ít chỗ nên phải đăng ký sớm: limited = có hạn.|registration=việc đăng ký; sign up=đăng ký`);
add(6,{text:[`To: Sales Team
From: Priya Nair
Date: October 14
Subject: Expense reports

Starting next month, all travel expenses must be submitted _(143)_ our new online system, ExpensePoint. Paper forms will no longer be accepted.

To use the system, log in with your company e-mail address and upload a photo of each receipt. _(144)_ Most reports are approved within three business days.

A short training video is available on the staff Web site. I strongly encourage everyone _(145)_ it before November 1. If you have questions after viewing the video, the accounting department will be happy to _(146)_ you.`]},
`(143)|through|between|against|along|Nộp qua hệ thống: through.|expense=chi phí; accept=chấp nhận
(144)|Your manager will then receive a message to review your report.|The new offices are closer to the train station.|Please remember to turn off your computer.|Our sales increased by six percent last year.|Câu trước nói tải hóa đơn lên, câu sau nói thời gian duyệt, nên ở giữa là bước quản lý xem báo cáo.|review=xem xét; approve=phê duyệt
(145)|to watch|watching|watched|watches|Encourage somebody to do something.|encourage=khuyến khích; available=có sẵn
(146)|assist|assistance|assistant|assisted|“Happy to” + động từ nguyên mẫu: assist = hỗ trợ.|accounting department=phòng kế toán; assist=hỗ trợ`);

const P7=(text,v,s)=>add(7,{text,v:voc(v)},s);
P7([`GREENLEAF CAR WASH

Spring Offer: Buy three Deluxe Washes and get the fourth one free!

Each Deluxe Wash includes an exterior wash, window cleaning, and vacuuming of the seats and floor.

Offer good March 1 through May 31 at our Elm Street location only. Purchase your wash card from any attendant. Cards do not expire.`],`exterior=bên ngoài; attendant=nhân viên phục vụ; expire=hết hạn; purchase=mua`,
`What is indicated about the offer?|It is available at one location.|It is for new customers only.|It must be purchased online.|It begins in May.|“At our Elm Street location only” nghĩa là chỉ áp dụng ở một nơi.
What is NOT mentioned as part of a Deluxe Wash?|Engine cleaning|Window cleaning|Vacuuming|Washing the outside of the car|Quảng cáo nêu rửa ngoài, lau kính, hút bụi; không nhắc rửa động cơ.`);
P7([`Tomas Berg (1:12 P.M.)
Hi, Aiko. I'm at the stationery store. They don't have the blue folders we usually order.

Aiko Mori (1:14 P.M.)
Do they have any other color? We need them for the workshop tomorrow morning.

Tomas Berg (1:15 P.M.)
Only green and white.

Aiko Mori (1:16 P.M.)
White will do. We can put the company sticker on the front.

Tomas Berg (1:17 P.M.)
Good idea. I'll get forty.`],`stationery=văn phòng phẩm; folder=bìa hồ sơ; workshop=buổi tập huấn; sticker=nhãn dán`,
`Why does Mr. Berg contact Ms. Mori?|A product is not available.|A workshop has been canceled.|He has lost a company card.|He cannot find the store.|Anh báo cửa hàng không có bìa màu xanh dương hay đặt.
At 1:16 P.M., what does Ms. Mori most likely mean when she writes, “White will do”?|White folders are acceptable.|She will paint the folders white.|Mr. White will help.|She prefers to wait for blue folders.|“Will do” ở đây nghĩa là dùng được: lấy bìa trắng cũng ổn.`);
P7([`To: Daniel Osei
From: Claremont Public Library
Date: April 6
Subject: Your reserved book

Dear Mr. Osei,

The book you requested, Building Small Boats by R. Kellerman, is now ready for pickup. We will hold it for you at the main desk until April 13. After that date, it will be offered to the next person on the list.

Please bring your library card. If you would like another person to collect the book for you, reply to this message with that person's name.

Claremont Public Library`],`reserve=đặt trước; pick up=lấy; collect=nhận, lấy; reply=trả lời`,
`Why was the e-mail sent?|To announce that an item is available|To remind Mr. Osei to return a book|To recommend a new author|To offer a library card|Thư báo cuốn sách ông yêu cầu đã sẵn sàng để lấy.
What should Mr. Osei do if he cannot go to the library himself?|Send the name of another person|Call the main desk|Pay a small fee|Choose a different book|Muốn người khác lấy hộ thì trả lời thư kèm tên người đó.`);
P7([`NOTICE TO HIKERS

The Pine Ridge Trail is closed between Marker 4 and Marker 7 because of fallen trees. Park staff expect to finish clearing the path by Friday, October 20.

Until then, hikers may reach the summit by taking the Lakeside Trail, which is about two kilometers longer. Please allow an extra forty minutes.

For the latest information, check the board at the visitor center.`],`trail=đường mòn; summit=đỉnh núi; clear=dọn dẹp; path=lối đi`,
`Why is part of the trail closed?|Trees are blocking the path.|A bridge is being built.|Animals have been seen there.|The visitor center is being repaired.|“Because of fallen trees”: cây đổ chắn lối đi.
What is suggested about the Lakeside Trail?|It leads to the top of the mountain.|It is closed until October 20.|It is the shortest route.|It starts at Marker 7.|Người leo núi có thể lên tới đỉnh (summit) bằng đường này, dù dài hơn hai kilômét.`);
P7([`BAKERY OWNER WINS BUSINESS AWARD

HALVORSEN (June 12)—Ingrid Solberg, owner of Solberg's Bakery, has been named Small Business Owner of the Year by the Halvorsen Chamber of Commerce.

Ms. Solberg opened the bakery eight years ago with just one employee. — [1] —. Today, she employs twenty-two people and supplies bread to eleven restaurants in the region. — [2] —.

The judges were especially impressed by her apprentice program. — [3] —. Each year, four young people spend six months learning to bake while earning a salary. "Several of them have gone on to open their own shops," Ms. Solberg said. — [4] —.`],`award=giải thưởng; employ=thuê, tuyển dụng; supply=cung cấp; apprentice=người học việc; impress=gây ấn tượng`,
`What is the article mainly about?|The achievement of a local business owner|The opening of a new restaurant|A change in bread prices|A cooking competition for young people|Bài báo nói bà chủ tiệm bánh được trao giải Chủ doanh nghiệp nhỏ của năm.
What is indicated about Solberg's Bakery?|It sells products to restaurants.|It has eleven locations.|It opened last year.|It employs only apprentices.|Tiệm cung cấp bánh mì cho mười một nhà hàng trong vùng.
In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? “It was started in partnership with a local high school.”|[3]|[1]|[2]|[4]|“It” thay cho chương trình học việc vừa nhắc ở câu trước, nên câu đặt ở vị trí [3].`);
P7([`Harlow Office Towers
Visitor Parking Information

Visitors may park in Garage B, which is reached from Finch Avenue. Take a ticket when you enter, and bring it with you to the reception desk.

Parking is free for the first two hours if your ticket is stamped by the company you are visiting. After two hours, the rate is $4 per hour. The maximum daily charge is $20.

Payment machines are located beside the elevators on every level. Please note that the machines do not accept cash. If you lose your ticket, you will be charged the full daily rate.

Garage A is reserved for employees with a permit. Vehicles without a permit will be removed at the owner's expense.`],`garage=nhà để xe; reception=quầy lễ tân; stamp=đóng dấu; permit=giấy phép; at one's expense=do ai chịu chi phí`,
`What must visitors do to park for free?|Have their tickets stamped|Arrive before noon|Use Garage A|Show a permit|Hai giờ đầu miễn phí nếu vé được công ty mà bạn đến thăm đóng dấu.
What is indicated about the payment machines?|They cannot be used with cash.|They are at the reception desk.|They are found only on the first level.|They give out visitor tickets.|“The machines do not accept cash”: máy không nhận tiền mặt.
How much will a visitor who loses a ticket pay?|$20|$4|$8|$2|Mất vé phải trả mức cả ngày, và mức tối đa một ngày là 20 đô.`);
P7([`To: All Employees
From: Marcus Thiele, Facilities Manager
Date: January 22
Subject: Fourth-floor kitchen

The kitchen on the fourth floor will be closed for remodeling from February 3 to February 21. The work will add a second sink, a larger refrigerator, and seating for sixteen people.

While the work is under way, please use the kitchen on the second floor. To avoid crowding, we ask that departments follow the lunch schedule posted on the door.

Everything in the fourth-floor refrigerator must be taken out by 5:00 P.M. on January 31. Any food left after that time will be thrown away. Personal dishes may be stored in Room 412.

Thank you for your cooperation.`],`remodel=tu sửa; sink=bồn rửa; crowding=sự đông đúc; store=cất giữ; cooperation=sự hợp tác`,
`What is one purpose of the memo?|To describe a temporary closure|To announce a company lunch|To introduce a new manager|To ask for ideas about a kitchen|Thư báo nhà bếp tầng bốn đóng cửa để tu sửa từ 3/2 đến 21/2.
What is NOT mentioned as an improvement?|New lighting|More seating|An additional sink|A bigger refrigerator|Thư nêu thêm bồn rửa, tủ lạnh lớn hơn và chỗ ngồi; không nhắc đèn.
What should employees do by January 31?|Remove their food|Sign a schedule|Clean Room 412|Order new dishes|Đồ trong tủ lạnh phải được lấy ra trước 5 giờ chiều ngày 31/1.`);
P7([`Job Opening: Front Desk Supervisor
Seabreeze Hotel, Coral Bay

The Seabreeze Hotel is seeking a front desk supervisor to lead a team of nine. The supervisor prepares weekly work schedules, trains new staff, and responds to guest concerns.

Requirements
• At least three years of hotel experience
• Excellent communication skills in English; a second language is an advantage
• Ability to work some evenings and weekends

We offer a competitive salary, free meals during shifts, and discounted stays at all twelve Seabreeze properties. Staff housing is available for the first three months for those moving from outside the area.

To apply, send a résumé and cover letter to careers@seabreezehotels.example by September 15. Interviews will be held by video during the last week of September. The successful candidate will begin on October 20.`],`supervisor=người giám sát; respond to=phản hồi; advantage=lợi thế; shift=ca làm; housing=chỗ ở; candidate=ứng viên`,
`What is a duty of the position?|Creating staff schedules|Cooking meals for guests|Designing advertisements|Managing twelve hotels|Giám sát viên lập lịch làm việc hằng tuần cho nhân viên.
What is stated as a requirement?|Previous work in hotels|Knowledge of two languages|A university degree|Residence in Coral Bay|Yêu cầu ít nhất ba năm kinh nghiệm khách sạn. Ngôn ngữ thứ hai chỉ là lợi thế.
What is offered to new employees who relocate?|A place to live for a limited time|A higher salary|Free flights|Language lessons|Có nhà ở cho nhân viên trong ba tháng đầu với người chuyển từ nơi khác đến.
When will interviews take place?|In late September|On September 15|In early October|On October 20|“During the last week of September” = cuối tháng Chín.`);
P7([`The Second Life of Old Phones

When Rafael Duarte repaired his sister's broken phone at the age of sixteen, he had no idea that it would lead to a career. — [1] —. Fifteen years later, his company, Renova Mobile, repairs and resells more than 40,000 phones a year.

The idea is simple. Renova buys used phones from businesses and individuals, replaces worn parts, and sells the phones at about half the price of new ones. — [2] —. Every phone comes with a one-year guarantee.

Finding skilled workers was the company's greatest challenge in its early years. — [3] —. Mr. Duarte solved the problem by opening a free training center next to the workshop. Graduates are not required to work for Renova, but about two-thirds choose to stay.

The company is now turning its attention to tablets and laptop computers. — [4] —. "People throw away devices that could easily last another five years," said Mr. Duarte. "We want to change that habit."`],`repair=sửa chữa; worn=bị mòn; guarantee=bảo hành; skilled=lành nghề; graduate=người tốt nghiệp; device=thiết bị; habit=thói quen`,
`What does Renova Mobile do?|It sells repaired phones.|It manufactures new phones.|It designs mobile applications.|It rents computers to schools.|Công ty mua máy cũ, thay linh kiện rồi bán lại.
How did Mr. Duarte solve a staffing problem?|By teaching people the necessary skills|By raising salaries|By moving to a larger city|By hiring his relatives|Anh mở trung tâm đào tạo miễn phí cạnh xưởng.
What is suggested about the company's future?|It will work with other types of devices.|It will close its training center.|It will raise its prices.|It will stop offering guarantees.|Công ty đang chuyển sự chú ý sang máy tính bảng và laptop.
In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? “Few people in the area had experience with such small parts.”|[3]|[1]|[2]|[4]|Câu này giải thích vì sao khó tìm thợ lành nghề, nên đặt ngay sau câu đó: vị trí [3].`);
P7([`Nadia Karim [10:02 A.M.]
Good morning. Can we go over the plans for the product demonstration on Thursday?

Leo Fontaine [10:03 A.M.]
Sure. The blenders arrived yesterday, and I've tested all six.

Nadia Karim [10:04 A.M.]
Great. Grace, how many people have signed up?

Grace Oyelaran [10:06 A.M.]
Fifty-three so far. That's more than the room can hold. It seats forty-five.

Leo Fontaine [10:07 A.M.]
Could we use the auditorium?

Grace Oyelaran [10:09 A.M.]
I checked. It's booked all day. But the lobby is free, and there's space for about eighty.

Nadia Karim [10:10 A.M.]
That could work. We'd need extra power outlets for the blenders, though.

Leo Fontaine [10:11 A.M.]
Leave that to me. The maintenance office has extension cords.

Nadia Karim [10:12 A.M.]
Thank you. Grace, please let everyone who registered know about the new location.`],`demonstration=buổi giới thiệu sản phẩm; sign up=đăng ký; auditorium=hội trường; lobby=sảnh; outlet=ổ cắm điện; extension cord=dây nối điện`,
`What are the writers preparing for?|A product demonstration|A job interview|A staff dinner|A building inspection|Cô Karim hỏi về kế hoạch buổi giới thiệu sản phẩm thứ Năm.
What problem does Ms. Oyelaran mention?|A room is too small.|A delivery is late.|Some machines are broken.|Few people have registered.|Có 53 người đăng ký nhưng phòng chỉ có 45 chỗ.
At 10:11 A.M., what does Mr. Fontaine most likely mean when he writes, “Leave that to me”?|He will get some electrical equipment.|He will leave the office early.|He will contact the guests.|He will carry the chairs.|Cô Karim cần thêm ổ điện, anh nhận lo việc này bằng dây nối.
What will Ms. Oyelaran most likely do next?|Send a message to registered guests|Reserve the auditorium|Test the blenders|Call the maintenance office|Cô Karim nhờ cô báo địa điểm mới cho người đã đăng ký.`);
P7([`BRIGHTWATER COMMUNITY CENTER
Summer Workshops

Watercolor Painting: Mondays, 6:00 P.M., $60
Introduction to Photography: Tuesdays, 7:00 P.M., $75
Container Gardening: Wednesdays, 5:30 P.M., $45
Home Repairs: Saturdays, 10:00 A.M., $80

All workshops meet once a week for six weeks, beginning the week of June 5. Materials are included except for Introduction to Photography, for which participants must bring their own camera. Center members receive a $10 discount on any workshop.`,`To: info@brightwatercenter.example
From: Helen Marsh
Date: May 24
Subject: Workshop question

Hello,

I signed up for the Saturday workshop last week and paid $70. I have just learned that I must travel for work on June 10, so I will miss the first session. Will I be able to catch up, or would it be better to move to another workshop? I am free on Wednesday evenings as well, but I already know quite a lot about growing plants.

Thank you for your advice.

Helen Marsh`],`material=vật liệu, tài liệu; participant=người tham gia; session=buổi học; catch up=theo kịp; discount=giảm giá`,
`What is indicated about the workshops?|They each last for six weeks.|They are all held in the evening.|They are for members only.|They begin in May.|Mỗi lớp học một buổi một tuần trong sáu tuần.
What must photography students provide?|A camera|Paper|A membership card|A sample of their work|Lớp nhiếp ảnh yêu cầu tự mang máy ảnh.
Why did Ms. Marsh write the e-mail?|To ask for advice about a missed class|To request a refund|To offer to teach a workshop|To report a wrong price|Cô sẽ vắng buổi đầu và hỏi nên học bù hay đổi lớp.
What is most likely true about Ms. Marsh?|She is a member of the center.|She has never used the center before.|She works at the center.|She lives far from the center.|Lớp thứ Bảy giá 80 đô nhưng cô trả 70, đúng mức giảm 10 đô cho hội viên.
What workshop does Ms. Marsh suggest she does not need?|Container Gardening|Home Repairs|Watercolor Painting|Introduction to Photography|Cô rảnh tối thứ Tư nhưng đã biết nhiều về trồng cây; lớp thứ Tư là Container Gardening.`);
P7([`Trailhead Outfitters
Return Policy

Unused items may be returned within 60 days of purchase for a full refund. Items that have been used may be exchanged for store credit within 30 days if they are in good condition. Boots and shoes must be returned in their original box.

Sale items cannot be refunded but may be exchanged for another size or color.

To return an item by mail, print a label from our Web site. Return shipping is free for members of our Summit Club; others pay a flat fee of $6.`,`To: Trailhead Outfitters Customer Service
From: Victor Lindgren
Date: November 18
Subject: Order 50917

Hello,

On November 2, I bought a pair of Ridgeline boots and a Storm jacket from your Web site. The jacket was part of your autumn sale. Both arrived quickly, and the boots are excellent.

The jacket, however, is too tight across the shoulders. I have not worn it outside. Could I send it back for a large? I have already printed the label, and I noticed that I was not charged for it.

Best regards,
Victor Lindgren`],`refund=hoàn tiền; store credit=tín dụng mua hàng; condition=tình trạng; flat fee=phí cố định; tight=chật`,
`What is indicated about used items?|They can be exchanged for store credit.|They can never be returned.|They must be returned within 60 days.|They are sold at a lower price.|Đồ đã dùng còn tốt có thể đổi lấy tín dụng mua hàng trong 30 ngày.
What does the policy require for returned shoes?|They must be in the original box.|They must be taken to a store.|They must be cleaned.|They must be a sale item.|Giày phải trả lại trong hộp gốc.
What is the problem with the jacket?|It does not fit well.|It is the wrong color.|It arrived late.|It is damaged.|Áo chật ở vai, tức là không vừa.
What will Trailhead Outfitters most likely do for Mr. Lindgren?|Send him a larger jacket|Refund the price of the jacket|Replace his boots|Refuse his request|Hàng giảm giá không hoàn tiền nhưng được đổi cỡ, và ông xin cỡ lớn.
What is suggested about Mr. Lindgren?|He belongs to the Summit Club.|He visited a store on November 2.|He often buys jackets.|He paid a $6 fee.|Ông không bị tính phí nhãn gửi trả; chỉ hội viên Summit Club được miễn.`);
P7([`Kestrel Valley Train Tours

Morning Express: Departs 8:30 A.M., returns 12:00 noon. Adults $35
Scenic Lunch Tour: Departs 11:00 A.M., returns 3:30 P.M. Includes a three-course lunch. Adults $68
Sunset Tour: Departs 5:00 P.M., returns 8:30 P.M. Live music on board. Adults $49

Children under 12 ride for half price. Groups of ten or more receive one free adult ticket. Tours run daily from April to October.`,`To: bookings@kestreltrains.example
From: Amara Nwosu
Date: July 8
Subject: Group booking

Hello,

I would like to reserve seats for my company's outing on Friday, July 28. There will be fourteen adults and no children. We would like the tour that includes a meal.

Two of our group do not eat meat. Could you tell me whether vegetarian dishes are available? Also, is there parking near the station for a small bus?

Thank you,
Amara Nwosu
Delmore Insurance`,`To: Amara Nwosu
From: Kestrel Valley Train Tours
Date: July 9
Subject: RE: Group booking

Dear Ms. Nwosu,

Thank you for choosing Kestrel Valley. Your seats are reserved. We will gladly prepare vegetarian meals for two guests.

Buses may park behind the station at no charge. Because of work on Station Road that week, please enter from Mill Lane. We suggest arriving twenty minutes before departure.

We look forward to welcoming you.

Colin Reyes`],`depart=khởi hành; course=món trong bữa ăn; on board=trên tàu; outing=chuyến đi chơi; vegetarian=chay; at no charge=miễn phí`,
`What is indicated about the train tours?|They do not operate in winter.|They are offered only on weekends.|They all include a meal.|They are free for children.|Tour chạy hằng ngày từ tháng Tư đến tháng Mười, nên không chạy mùa đông.
What tour did Ms. Nwosu most likely book?|The Scenic Lunch Tour|The Morning Express|The Sunset Tour|A private evening tour|Cô muốn tour có bữa ăn; chỉ Scenic Lunch Tour kèm bữa trưa ba món.
How many tickets will Ms. Nwosu's group most likely pay for?|Thirteen|Fourteen|Ten|Twelve|Nhóm 14 người lớn; nhóm từ mười người được tặng một vé, nên trả 13 vé.
What does Mr. Reyes recommend?|Using Mill Lane to reach the station|Taking a taxi|Bringing food for the trip|Changing the date|Đường Station Road đang thi công nên ông khuyên vào từ Mill Lane.
By what time should the group arrive at the station?|10:40 A.M.|8:10 A.M.|11:20 A.M.|4:40 P.M.|Tour khởi hành 11:00 và nên đến trước 20 phút: 10:40.`);
P7([`Westbrook Business Journal

LOCAL FIRM TO MOVE DOWNTOWN
August 4—Accounting firm Pell & Ashby will move its headquarters from the Northgate Business Park to the former Union Bank building on Court Street. The four-story building has been empty for three years.

"Our clients want us to be easier to reach by public transportation," said managing partner Joan Ashby. The move will take place in January, after renovations are complete. The firm plans to lease the ground floor to a café.`,`To: Joan Ashby
From: Peter Donnelly, Donnelly Construction
Date: November 10
Subject: Court Street update

Dear Ms. Ashby,

Work on the second, third, and fourth floors is finished. On the ground floor, however, we found that the old wiring does not meet current safety standards and must be replaced. This will add about two weeks to the project and $18,000 to the cost.

The delay should not affect your office staff, who can move in as planned. Only the opening of the ground-floor business will be later than expected.

Please confirm that we may proceed.

Peter Donnelly`,`To: Peter Donnelly
From: Joan Ashby
Date: November 11
Subject: RE: Court Street update

Dear Peter,

Thank you for letting me know promptly. Please go ahead with the electrical work. We set aside $25,000 for unexpected costs, so there is no difficulty there.

I will speak with Sofia Brandt today about the new date. She had hoped to start serving customers in the first week of January, but I am sure she will understand.

Joan`],`headquarters=trụ sở chính; former=trước đây; lease=cho thuê; wiring=hệ thống dây điện; standard=tiêu chuẩn; proceed=tiến hành; set aside=để dành`,
`Why is Pell & Ashby moving?|To be more convenient for clients|To reduce its rent|To hire more employees|To be closer to a bank|Khách muốn công ty dễ tới hơn bằng phương tiện công cộng.
What is indicated about the building on Court Street?|It was once used by a bank.|It was built three years ago.|It has five floors.|It is in a business park.|Bài báo gọi đây là tòa nhà trước kia của Union Bank.
What problem did Mr. Donnelly report?|Some electrical wiring is unsafe.|The roof is leaking.|A worker is sick.|Some materials were not delivered.|Dây điện cũ ở tầng trệt không đạt tiêu chuẩn an toàn.
What is suggested about the additional cost?|It is less than the amount reserved for such expenses.|It will be paid by the café.|It will delay the office move.|It must be approved by a bank.|Chi phí thêm là 18.000 đô, trong khi công ty đã để dành 25.000 đô.
Who most likely is Ms. Brandt?|The operator of a café|An accountant|An electrician|A newspaper reporter|Tầng trệt cho quán cà phê thuê, và cô Brandt dự định phục vụ khách từ đầu tháng Một.`);
P7([`The Fernhill Hotel
Conference Room Rates (per day)

Aspen Room: seats 20, $150
Birch Room: seats 40, $260
Cedar Room: seats 80, $420
Dogwood Hall: seats 200, $900

All rooms include a projector and wireless Internet. Coffee service is available for $5 per person. Reservations canceled fewer than seven days before the event are charged 50 percent of the room rate.`,`To: events@fernhillhotel.example
From: Jonas Keller
Date: March 2
Subject: Reservation for March 28

Hello,

I would like to reserve a room for a one-day sales meeting on March 28. We expect 35 people. We will need a projector, and I would like to order coffee for everyone.

Could you also tell me whether the hotel can provide a box lunch?

Jonas Keller
Alder Medical Supplies`,`To: Jonas Keller
From: Renata Silva, Fernhill Hotel
Date: March 24
Subject: RE: Change to your reservation

Dear Mr. Keller,

I received your message this morning about canceling the March 28 meeting. I am sorry to hear that your guest speaker is ill.

As you know, our policy applies to cancellations made this close to the event. However, if you choose a new date within the next three months, we will apply the full amount of that charge to your new booking.

Please call me if you would like to discuss available dates.

Renata Silva`],`rate=giá; projector=máy chiếu; reservation=đặt chỗ; cancel=hủy; policy=chính sách; apply=áp dụng`,
`What is included with every room?|A projector|Coffee|Lunch|A microphone|Bảng giá ghi mọi phòng đều có máy chiếu và Internet không dây. Cà phê tính thêm tiền.
What room did Mr. Keller most likely reserve?|The Birch Room|The Aspen Room|The Cedar Room|Dogwood Hall|Có 35 người: phòng Aspen chỉ 20 chỗ, phòng nhỏ nhất đủ chỗ là Birch với 40 chỗ.
What does Mr. Keller ask about?|Food service|Parking|Room decorations|Overnight stays|Ông hỏi khách sạn có cung cấp hộp cơm trưa không.
Why was the meeting canceled?|A speaker became sick.|The room was too small.|The hotel was closed.|Few people could attend.|Thư nhắc diễn giả khách mời bị ốm.
How much will Mr. Keller most likely be charged for canceling?|$130|$260|$75|$210|Hủy trước bốn ngày nên bị tính 50% giá phòng Birch: một nửa của 260 đô là 130 đô.`);
if(n!=201)console.warn('Đề 1 có số câu lạ:',n-101);
})();
