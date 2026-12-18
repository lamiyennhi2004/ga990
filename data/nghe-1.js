/* Đề Listening số 1: 100 câu tự soạn, không phải đề của ETS.
   Dòng: câu hỏi | đáp án đúng | đáp án sai~vì sao sai ... | giải thích | từ vựng. Đáp án đúng luôn đứng đầu. */
(()=>{const D=window.TOEIC_DE(3,'l1q',1),svg=s=>`<svg class="pic" viewBox="0 0 560 320" role="img" aria-label="Tranh của câu hỏi Part 1">${s}</svg>`;
const man=(x,y,sh,pa,arm,hair='#3a2418',long='')=>`<g transform="translate(${x} ${y})"><path stroke="${pa}" stroke-width="17" stroke-linecap="round" fill="none" d="M-9 82V146M10 82V146"/><rect x="-21" y="19" width="43" height="70" rx="15" fill="${sh}"/>${long}<circle r="18" fill="#dba27c"/><path fill="${hair}" d="M-19 2q-2-24 19-24t19 22q-10-9-20-8t-18 10z"/><path stroke="${sh}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none" d="${arm}"/></g>`;
const lg='<path fill="#5b3420" d="M-19-2q0-21 19-21t19 21l3 34h-12l-4-24h-18l-2 26h-9z"/>',pot=(x,y)=>`<path fill="#c9683c" d="M${x-20} ${y}h40l-6 34h-28z"/><path fill="#3f8f4d" d="M${x} ${y}q-30-12-24-46 22 8 24 34 0-34 22-44 10 36-22 56z"/>`;
D(1,{pic:svg(`<path fill="#e6f1e4" d="M0 0h560v320H0z"/><path fill="#cdb894" d="M0 262h560v58H0z"/><path fill="#fff" d="M300 30h220v110H300z"/><path fill="#a8d6f2" d="M310 40h95v90h-95zM415 40h95v90h-95z"/><path fill="#8a5a35" d="M290 226h240v14H290zM305 240h12v55h-12zM503 240h12v55h-12z"/>${pot(335,192)+pot(410,192)+pot(485,192)}<path fill="#4b7fb5" d="M232 150h42v34h-42z"/><path stroke="#4b7fb5" stroke-width="8" fill="none" d="M272 172 306 148M236 152q16-26 34 0"/><path stroke="#58a9e8" stroke-width="4" stroke-dasharray="7 6" d="M310 150 326 182M316 148 336 180"/>${man(190,108,'#e6261f','#26334d','M12 34 34 58 56 46','#5b3420',lg)}`)},
`Chọn câu mô tả đúng bức tranh.|A woman is watering some plants.|A woman is planting a tree.~Cây đã nằm trong chậu, cô không trồng cây|A woman is opening a window.~Có cửa sổ nhưng cô không mở nó|A woman is washing some dishes.~Không có chén đĩa nào|Người phụ nữ cầm bình tưới nghiêng về phía chậu cây: watering plants.|water=tưới nước; plant=cây; trồng`);
D(1,{pic:svg(`<path fill="#9fb2c4" d="M0 0h560v320H0z"/><path fill="#7b8b9a" d="M0 250h560v70H0z"/><path fill="#6b7886" d="M30 70h120v180H30zM410 40h120v210H410z"/><path fill="#e9d88a" d="M50 92h25v30H50zM100 92h25v30h-25zM430 66h25v30h-25zM482 66h25v30h-25z"/><g stroke="#dcecf8" stroke-width="3">${[...Array(26)].map((_,i)=>`<path d="M${(i*73)%560} ${(i*47)%230}l-7 22"/>`).join('')}</g><path stroke="#333" stroke-width="5" d="M306 62V150"/><path fill="#e6261f" d="M196 92q12-72 110-72t110 72q-18-14-36 0-18-14-37 0-18-14-37 0-18-14-37 0-18-14-36 0-18-14-37 0z"/>${man(280,118,'#26334d','#3b3f46','M12 34 34 52 26 22')}`)},
`Chọn câu mô tả đúng bức tranh.|A man is holding an umbrella.|A man is folding a jacket.~Ông không gấp áo|A man is waiting inside a building.~Ông đứng ngoài trời mưa|A man is crossing a bridge.~Không có cây cầu|Người đàn ông đứng dưới mưa, tay cầm ô: holding an umbrella.|hold=cầm; umbrella=ô, dù`);
D(1,{pic:svg(`<path fill="#cfe8fb" d="M0 0h560v320H0z"/><path fill="#8fb89a" d="M0 116q150-40 300-8t260-12v40H0z"/><path fill="#3f86b8" d="M0 130h560v190H0z"/><path fill="#9c6b40" d="M0 246h560v26H0z"/><g fill="#6d4526">${[40,180,320,460].map(x=>`<path d="M${x} 236h14v84h-14z"/>`).join('')}</g>${[[110,'#fff'],[270,'#ffb400'],[430,'#e6261f']].map(([x,c])=>`<path stroke="#444" stroke-width="5" d="M${x} 90v116"/><path fill="#fff" d="M${x+5} 94v96h44z"/><path fill="${c}" d="M${x-56} 204h112l-18 32h-78z"/><path stroke="#333" stroke-width="3" d="M${x-40} 220 ${x-62} 250"/>`).join('')}`)},
`Chọn câu mô tả đúng bức tranh.|Some boats are tied to a dock.|Some people are swimming in the water.~Tranh không có người|A boat is being painted.~Cần có người đang sơn|Passengers are getting off a ship.~Không có hành khách|Ba chiếc thuyền được buộc vào cầu tàu. Tranh không có người nên loại mọi câu nói về người.|dock=cầu tàu; tie=buộc`);
D(1,{pic:svg(`<path fill="#f0ece4" d="M0 0h560v320H0z"/><path fill="#c7b79c" d="M0 256h560v64H0z"/><path fill="#fff" stroke="#b9b1a3" stroke-width="5" d="M215 26h130v78H215z"/><path stroke="#0a5cff" stroke-width="5" fill="none" d="M230 88 258 66 284 74 326 42"/>${man(196,104,'#26334d','#3b3f46','M14 36 48 62 84 58')}${man(364,104,'#0a7d54','#26334d','M-14 36-48 62-84 58','#5b3420',lg)}<circle cx="280" cy="162" r="10" fill="#dba27c"/>`)},
`Chọn câu mô tả đúng bức tranh.|They are shaking hands.|They are moving a table.~Không có cái bàn nào được dời|They are looking at a map.~Trên tường là biểu đồ, và họ nhìn nhau|They are sitting side by side.~Họ đang đứng|Hai người đứng đối diện và bắt tay nhau: shaking hands.|shake hands=bắt tay; side by side=cạnh nhau`);
D(1,{pic:svg(`<path fill="#f3e7d3" d="M0 0h560v320H0z"/><path fill="#b98f5b" d="M0 270h560v50H0z"/><path fill="#7a4e2d" d="M40 24h320v246H40z"/>${[38,114,190].map((y,r)=>`<path fill="#f7ecd9" d="M52 ${y}h296v66H52z"/>${[...Array(18)].map((_,i)=>`<path fill="${['#e6261f','#0a5cff','#ffb400','#00804a','#6a4c93','#26334d'][(i*5+r*2)%6]}" d="M${56+i*16} ${y+8+(i*7+r*5)%16}h13v${58-(i*7+r*5)%16}h-13z"/>`).join('')}`).join('')}<path fill="#4f7f74" d="M405 170q0-26 26-26h62q26 0 26 26v46H405z"/><path fill="#3f6a60" d="M390 196h26v64h-26zM508 196h26v64h-26zM410 222h104v38H410z"/>`)},
`Chọn câu mô tả đúng bức tranh.|Books have been arranged on shelves.|A librarian is helping a customer.~Không có ai trong tranh|Some shelves are empty.~Kệ nào cũng đầy sách|A chair is being carried into a room.~Ghế đứng yên, không ai khiêng|Sách xếp kín các ngăn kệ, cạnh đó là ghế trống. “Have been arranged” = đã được xếp.|arrange=sắp xếp; shelf=kệ`);
D(1,{pic:svg(`<path fill="#cfe8fb" d="M0 0h560v320H0z"/><path fill="#a9adb3" d="M0 250h560v70H0z"/><path fill="#fff" stroke="#9aa1a9" stroke-width="4" d="M270 60h180v170H270z"/><path fill="#26334d" d="M284 74h60v142h-60z"/><path fill="#0a5cff" d="M450 116h54l36 54v60h-90z"/><path fill="#cfe8fb" d="M464 130h34l20 36h-54z"/><circle cx="320" cy="244" r="27" fill="#222"/><circle cx="486" cy="244" r="27" fill="#222"/><circle cx="320" cy="244" r="11" fill="#bbb"/><circle cx="486" cy="244" r="11" fill="#bbb"/><path fill="#c99a5f" d="M164 138h74v56h-74z"/><path stroke="#a87a42" stroke-width="5" d="M201 138v56"/>${man(138,110,'#ffb400','#26334d','M12 36 22 68 48 72')}`)},
`Chọn câu mô tả đúng bức tranh.|A man is carrying a box.|A man is driving a truck.~Ông đứng ngoài xe|A man is repairing a wheel.~Ông không chạm vào bánh xe|A man is loading a shopping cart.~Không có xe đẩy hàng|Người đàn ông ôm một cái hộp đi về phía xe tải: carrying a box.|carry=mang, khiêng; truck=xe tải`);

`When does the pharmacy open?|At eight in the morning.|Across from the bank.~Trả lời cho Where|Yes, I opened it.~Câu hỏi When không trả lời bằng Yes; bẫy lặp từ open|“When” hỏi thời gian.|pharmacy=hiệu thuốc
Who left this package on my desk?|The new mail clerk, I think.|On the top shelf.~Trả lời cho Where|It's quite heavy.~Tả gói hàng, không nói ai để|“Who” hỏi người.|package=gói hàng; mail clerk=nhân viên thư tín
Where can I get a visitor's badge?|At the security desk.|For two visitors.~Bẫy lặp từ visitor|Around nine thirty.~Trả lời cho When|“Where” hỏi nơi chốn.|badge=thẻ đeo; security=an ninh
Why is the cafeteria so crowded today?|There's a conference in the building.|The soup and a sandwich.~Trả lời cho What|No, it's on the first floor.~Why không trả lời bằng No|Có hội nghị nên đông: nêu lý do mà không cần “because”.|crowded=đông đúc
How did you travel to the trade show?|I took the express train.|It was very informative.~Nói về hội chợ, không phải cách đi|Four days ago.~Trả lời cho When|“How” ở đây hỏi phương tiện.|trade show=hội chợ thương mại
Do you need help carrying those chairs?|Thanks, but I can manage.|They're comfortable.~Tả ghế, không đáp lời đề nghị|A chairperson was elected.~Bẫy âm chair|Đề nghị giúp, người kia từ chối lịch sự: “I can manage” = tôi tự lo được.|manage=xoay xở được
Which of these frames do you prefer?|The silver one.|I framed the photograph.~Bẫy lặp từ frame|By tomorrow at noon.~Trả lời cho When|“Which” đáp bằng “the … one”.|frame=khung
Isn't Ms. Haddad in the office this week?|No, she's on vacation.|An official document.~Bẫy âm office|In the filing cabinet.~Trả lời cho đồ vật|Câu hỏi phủ định vẫn trả lời như thường: No = cô ấy không có ở văn phòng.|on vacation=đi nghỉ
How much does the annual membership cost?|Ninety dollars.|Since last year.~Trả lời cho How long|More than fifty members.~Bẫy âm member|“How much” hỏi giá tiền.|membership=tư cách hội viên; annual=hằng năm
Would you rather meet today or tomorrow?|Either day is fine with me.|Yes, I'd love to.~Câu hỏi lựa chọn không trả lời bằng Yes|We met at a seminar.~Bẫy âm meet|“Either is fine” = ngày nào cũng được, đáp án hay gặp cho câu hỏi “or”.|either=một trong hai
What did the client think of the new logo?|She asked for a few changes.|At the client's office.~Trả lời cho Where|I think it's raining.~Bẫy lặp từ think|Khách muốn sửa vài chỗ, tức là cho biết ý kiến.|client=khách hàng
Could you turn down the music, please?|Sorry, I didn't realize it was so loud.|Turn left at the corner.~Bẫy lặp từ turn|She plays the violin.~Bẫy chủ đề âm nhạc|Xin vặn nhỏ nhạc, người kia xin lỗi vì mở to.|turn down=vặn nhỏ
Hasn't the repair technician arrived yet?|He's parking his van now.|A pair of gloves.~Bẫy âm repair – pair|It was a technical manual.~Bẫy âm technician|Ngụ ý anh ấy vừa tới nơi.|repair=sửa chữa
I can't find the key to the supply closet.|Try the top drawer.|It's close to the station.~Bẫy âm closet – close|We need more supplies.~Bẫy âm supply|Câu kể nêu vấn đề, đáp lại bằng gợi ý chỗ tìm.|supply closet=tủ đồ dùng; drawer=ngăn kéo
When will the results of the survey be ready?|Olivia is still working on them.|About three hundred people.~Trả lời cho How many|Yes, I filled it out.~When không trả lời bằng Yes|Trả lời gián tiếp: chưa xong, Olivia còn đang làm.|survey=khảo sát; result=kết quả
Who's going to lead the workshop on Friday?|Didn't you see the schedule?|In the training room.~Trả lời cho Where|It's a good shop.~Bẫy âm workshop – shop|Hỏi ngược lại để ngụ ý lịch đã ghi rõ.|lead=dẫn dắt
Let's order lunch from the Thai restaurant.|I was thinking the same thing.|In alphabetical order.~Bẫy nghĩa khác của order|The restaurant was painted.~Không đáp lời rủ|“I was thinking the same thing” = tôi cũng định vậy, tức là đồng ý.|order=đặt món
How often is the equipment inspected?|Twice a year.|By a safety engineer.~Trả lời cho By whom|Two inches wide.~Trả lời cho kích thước|“How often” hỏi tần suất.|inspect=kiểm tra; equipment=thiết bị
You've already paid the electricity bill, haven't you?|Yes, I did it online last night.|Bill works in accounting.~Bẫy tên người Bill|The lights are too bright.~Bẫy chủ đề điện|Câu hỏi đuôi, đáp như câu Yes/No.|bill=hóa đơn; electricity=điện
Where should I put these extra brochures?|Aren't there any in the display rack?|They were printed in color.~Không nói chỗ để|An extra ten dollars.~Bẫy lặp từ extra|Hỏi lại để gợi ý nơi để: kệ trưng bày.|brochure=tờ giới thiệu; rack=giá, kệ
Why don't we hold the picnic at Lakeview Park?|It's closed for repairs this month.|I'll hold your bag.~Bẫy lặp từ hold|A basket and some plates.~Bẫy chủ đề dã ngoại|“Why don't we” là lời gợi ý; công viên đang đóng nên không được.|hold=tổ chức
Is the shipment going by air or by sea?|By air, since it's urgent.|A ship and a plane.~Bẫy âm ship|I can see it from here.~Bẫy âm sea – see|Chọn một trong hai và nêu lý do.|shipment=lô hàng; urgent=gấp
The projector in this room isn't working.|There's another one next door.|The project ends in May.~Bẫy âm projector – project|She works in this room.~Bẫy lặp từ work|Nêu vấn đề, đáp bằng cách giải quyết: phòng bên có máy khác.|projector=máy chiếu
What's the fastest way to the convention center?|I usually take the subway.|It's a very large center.~Tả trung tâm, không chỉ đường|Faster than last time.~Bẫy âm fast|Trả lời bằng cách mình hay đi.|convention center=trung tâm hội nghị
Are you applying for the manager position?|I haven't decided yet.|At the top of the application.~Bẫy âm apply – application|He's a good manager.~Bẫy lặp từ manager|Chưa quyết định, không nhất thiết Yes hay No.|apply for=nộp đơn xin; position=vị trí`.split('\n').forEach(l=>{const i=l.indexOf('|');D(2,{say:l.slice(0,i)},'Chọn câu đáp phù hợp nhất.'+l.slice(i))});

const C=(part,lines,v,q,text)=>D(part,{lines:lines.trim().split('\n'),v,...(text?{text:[text]}:{})},q);
C(3,`M: Hi, I ordered a cake for my daughter's birthday. The name is Ellison.
W: Let me look. Yes, a chocolate cake for twenty people. It will be ready at four o'clock.
M: Oh. I thought it would be done by noon. The party starts at three.
W: I'm so sorry about that. I'll speak to our baker and ask him to finish yours first.`,`bake=nướng bánh; order=đặt hàng`,
`Where most likely are the speakers?|At a bakery|At a bank~Không nhắc tiền gửi hay tài khoản|At a school~Chỉ nhắc con gái, không có trường|At a toy store~Món đặt là bánh, không phải đồ chơi|Đặt bánh và nhắc “our baker” nên là tiệm bánh.
What is the problem?|An order will not be ready on time.|A name was spelled wrong.~Tên được tìm thấy ngay|A cake is too small.~Bánh đủ cho hai mươi người|A party was canceled.~Tiệc vẫn bắt đầu lúc ba giờ|Bánh xong lúc bốn giờ, tiệc bắt đầu lúc ba giờ.
What does the woman say she will do?|Talk to a coworker|Offer a refund~Không nhắc hoàn tiền|Deliver the cake~Không nhắc giao bánh|Change the flavor~Vị sô-cô-la không đổi|“I'll speak to our baker” = nói với đồng nghiệp.`);
C(3,`W: Kenji, are you joining the running club this year? We meet every Wednesday after work.
M: I'd like to, but I have an evening class on Wednesdays.
W: That's too bad. We might add a Saturday morning run if enough people are interested.
M: That would be perfect for me. How can I let the organizers know?
W: There's a form on the employee Web site. It only takes a minute.`,`join=tham gia; organizer=người tổ chức; form=mẫu đơn`,
`What are the speakers discussing?|An exercise group|A company dinner~Không nhắc bữa ăn|A sales report~Không nhắc công việc bán hàng|A language course~Anh có lớp buổi tối nhưng không rõ lớp gì|“Running club” = nhóm chạy bộ, tức là nhóm tập thể dục.
Why is the man unable to attend on Wednesdays?|He takes a class.|He works late.~Anh học, không làm thêm giờ|He has an injury.~Không nhắc chấn thương|He travels for business.~Không nhắc công tác|“I have an evening class on Wednesdays.”
What does the woman suggest the man do?|Fill out an online form|Call the organizers~Cô chỉ nhắc mẫu đơn|Buy new shoes~Không nhắc giày|Come on Wednesday~Anh bận thứ Tư|Có mẫu đơn trên trang web nhân viên.`);
C(3,`W: Good afternoon. I'm here to see Mr. Alvarez about renting the office on the third floor.
M: Welcome. He's finishing a phone call. He'll be with you shortly.
W: No problem. Actually, could you tell me whether parking is included in the rent?
M: Each office comes with two spaces. If you need more, they're fifty dollars a month.
W: That's good to know. We have five employees, so we'd probably need extra spaces.`,`rent=thuê; tiền thuê; shortly=ngay thôi; include=bao gồm`,
`Why is the woman visiting?|To ask about an office space|To interview for a job~Cô muốn thuê văn phòng|To repair a telephone~Cuộc gọi là của ông Alvarez|To deliver some furniture~Không nhắc đồ đạc|Cô tới gặp ông Alvarez về việc thuê văn phòng tầng ba.
What does the woman ask about?|Parking|Building security~Không nhắc an ninh|Internet service~Không nhắc mạng|Opening hours~Không nhắc giờ mở cửa|Cô hỏi tiền thuê có gồm chỗ đỗ xe không.
What does the woman imply about her company?|It will need more than two parking spaces.|It is moving to another city.~Không nhắc chuyển thành phố|It has fifty employees.~Năm mươi là giá chỗ đỗ; công ty có năm người|It owns a building.~Cô đang đi thuê|Có năm nhân viên nhưng mỗi văn phòng chỉ có hai chỗ đỗ.`);
C(3,`M: Thank you for calling Blue Harbor Hotel. How may I help you?
W: I stayed with you last weekend, and I think I left my phone charger in the room.
M: I'm sorry to hear that. Which room were you in?
W: Room 418. It's a white charger with a blue sticker on it.
M: One moment. Yes, our cleaning staff found it on Sunday. Would you like us to mail it to you?
W: That would be great. You should have my address from the reservation.`,`charger=sạc điện thoại; reservation=đặt phòng; mail=gửi bưu điện`,
`Why is the woman calling?|She left something behind.|She wants to book a room.~Cô đã ở cuối tuần trước|She was charged too much.~Bẫy âm charger – charged|Her room was not clean.~Nhân viên dọn phòng chỉ là người nhặt được|Cô để quên sạc điện thoại trong phòng.
What does the man ask the woman for?|A room number|A credit card~Không nhắc thẻ|An address~Địa chỉ đã có trong thông tin đặt phòng|A receipt~Không nhắc hóa đơn|“Which room were you in?”
What will the man most likely do?|Send an item to the woman|Clean Room 418~Phòng đã dọn rồi|Cancel a reservation~Không nhắc hủy|Buy a new charger~Sạc đã tìm thấy|Anh đề nghị gửi qua bưu điện và cô đồng ý.`);
C(3,`W: Marco, have you seen the new uniforms? They arrived this morning.
M: Yes, I tried one on. The material is lighter, so it should be more comfortable in the kitchen.
W: I agree. But the color is darker than what we saw in the catalog.
M: I noticed that too. Still, dark colors hide stains better.
W: That's true. I'll tell the owner that we're happy with them. We open in an hour, so let's hand them out to the staff.`,`uniform=đồng phục; material=chất liệu; stain=vết bẩn; hand out=phát`,
`Where do the speakers most likely work?|At a restaurant|At a clothing store~Họ mặc đồng phục, không bán quần áo|At a hospital~Nhắc nhà bếp và chủ quán|At a laundry service~Vết bẩn chỉ là ý phụ|Có “the kitchen”, “the owner” và “we open in an hour”.
What does the woman say about the uniforms?|Their color is not what she expected.|They are too expensive.~Không nhắc giá|They are too small.~Không nhắc cỡ|They arrived late.~Chúng đến sáng nay, không nói trễ|Màu tối hơn trong catalog.
What will the speakers do next?|Distribute the uniforms|Return the uniforms~Họ hài lòng|Call the supplier~Cô chỉ báo chủ quán|Clean the kitchen~Không nhắc dọn bếp|“Let's hand them out” = phát đồng phục: distribute.`);
C(3,`M: Hi, Farah. How is the translation of the user manual coming along?
W: I've finished the first six chapters. But chapter seven has a lot of technical terms, and I'm not sure about some of them.
M: Why don't you ask Stefan? He used to be an engineer.
W: Good idea. Is he in today?
M: He's at the factory until two. You could catch him after that.`,`translation=bản dịch; manual=sách hướng dẫn; technical term=thuật ngữ kỹ thuật`,
`What is the woman working on?|Translating a document|Repairing a machine~Sách nói về máy, cô không sửa máy|Designing a Web site~Không nhắc trang web|Writing a novel~Đây là sách hướng dẫn|Cô đang dịch sách hướng dẫn sử dụng.
Why does the man recommend Stefan?|He has technical knowledge.|He speaks several languages.~Không nhắc ngoại ngữ|He wrote the manual.~Không nói ai viết|He is the woman's manager.~Không nhắc chức vụ này|Stefan từng là kỹ sư nên hiểu thuật ngữ.
When can the woman speak with Stefan?|After two o'clock|Before noon~Lúc đó anh ở nhà máy|Tomorrow morning~Hôm nay gặp được|At six o'clock~Sáu là số chương đã xong|“He's at the factory until two.”`);
C(3,`W: The client just called. They want the garden finished by the twentieth instead of the thirtieth.
M: That's ten days earlier. We haven't even received the stones for the path.
W: I know. I told them it would cost more because we'd need extra workers.
M: And what did they say?
W: They don't mind. They're hosting a wedding there.
M: All right. I'll call the supplier and see if the stones can be delivered this week.`,`path=lối đi; supplier=nhà cung cấp; host=tổ chức; instead of=thay vì`,
`What industry do the speakers most likely work in?|Landscaping|Catering~Tiệc cưới là của khách|Travel~Không nhắc du lịch|Publishing~Không nhắc xuất bản|Họ làm vườn và lối đi bằng đá: thiết kế cảnh quan.
What has changed?|A deadline|A location~Vẫn là khu vườn đó|A price list~Giá tăng là hệ quả, không phải điều khách đổi|A team leader~Không nhắc|Hạn từ ngày 30 dời lên ngày 20.
What does the man say he will do?|Contact a supplier|Attend a wedding~Đám cưới của khách|Hire a driver~Không nhắc tài xế|Visit the client~Anh chỉ gọi nhà cung cấp|Anh gọi nhà cung cấp hỏi đá giao trong tuần được không.`);
C(3,`M: Excuse me. Is this the line for the ten-thirty ferry?
W: It is, but that one is full. The next ferry with seats leaves at eleven fifteen.
M: Hmm. I have to meet a customer on the island at noon.
W: The trip takes thirty minutes, so you should still make it.
M: That's a relief. One ticket, then, please.
W: That's twelve dollars. And you may want to sit inside. It's quite windy today.`,`ferry=phà; island=đảo; relief=sự nhẹ nhõm; windy=nhiều gió`,
`What does the woman say about the ten-thirty ferry?|It has no seats left.|It has been canceled.~Phà vẫn chạy, chỉ hết chỗ|It is late.~Không nhắc trễ|It costs more.~Không so giá|“That one is full.”
Why does the man say, “That's a relief”?|He will arrive in time for a meeting.|The ticket is cheap.~Anh nói trước khi biết giá|The weather will improve.~Trời vẫn gió|He found his customer.~Khách đang ở trên đảo|Phà 11:15 đi mất 30 phút, anh tới trước 12 giờ.
What does the woman recommend?|Sitting indoors|Buying a return ticket~Không nhắc vé khứ hồi|Wearing a hat~Không nhắc mũ|Taking a later ferry~Anh đã mua chuyến 11:15|Trời nhiều gió nên ngồi bên trong.`);
C(3,`W: Thanks for coming in, Mr. Osman. I enjoyed looking at your portfolio. The magazine covers are impressive.
M: Thank you. I worked on those for about three years.
W: We mostly make packaging for food companies. Do you have any experience with that?
M: Not directly, but I took a course in package design last summer.
W: That's helpful. Would you be willing to complete a short sample project for us? We'd pay you for your time.
M: Of course. When would you need it?`,`portfolio=hồ sơ tác phẩm; packaging=bao bì; sample=mẫu; be willing to=sẵn lòng`,
`Who most likely is the man?|A graphic designer|A food scientist~Công ty làm bao bì cho hãng thực phẩm|A magazine reporter~Anh làm bìa tạp chí, không viết báo|A delivery driver~Không nhắc giao hàng|Anh có hồ sơ bìa tạp chí và học thiết kế bao bì.
What did the man do last summer?|He took a course.|He started a company.~Không nhắc mở công ty|He moved to a new city.~Không nhắc|He worked for a food company.~Anh chưa làm trực tiếp mảng này|“I took a course in package design last summer.”
What does the woman ask the man to do?|Complete a sample project|Send a résumé~Cô đã xem hồ sơ|Meet a client~Không nhắc gặp khách|Return on Monday~Không nhắc thứ Hai|Cô nhờ làm một dự án mẫu ngắn, có trả tiền.`);
C(3,`M: Lucia, the museum just confirmed our group visit for next Thursday.
W: Wonderful. How many students can we bring?
M: Up to thirty. But they need one adult for every ten students.
W: So that's three adults. You and I can go, and I'll ask Mr. Brandt.
M: He's teaching that day. What about Ms. Ito?
W: Good thinking. I'll stop by her classroom after lunch.`,`confirm=xác nhận; up to=tối đa; stop by=ghé qua`,
`Who most likely are the speakers?|Teachers|Museum guides~Họ đưa học sinh đến bảo tàng|Bus drivers~Không nhắc lái xe|Artists~Không nhắc tác phẩm của họ|Họ đưa học sinh đi và nhắc đồng nghiệp đang dạy.
What requirement does the man mention?|There must be enough adults.|Tickets must be printed.~Không nhắc vé|Students must wear uniforms.~Không nhắc|Payment must be made early.~Không nhắc tiền|Cứ mười học sinh phải có một người lớn.
What will the woman do after lunch?|Speak with Ms. Ito|Call the museum~Bảo tàng đã xác nhận|Teach a class~Ông Brandt mới là người dạy|Buy some tickets~Không nhắc mua vé|Cô sẽ ghé lớp của cô Ito.`);
C(3,`W: I'd like to send this box to Toronto. How much will it be?
M: It depends on how fast you need it. Here are our options.
W: It has to be there by Wednesday, and today is Monday.
M: Then you'll want the two-day service.
W: All right. There's glass inside. Can you mark the box?
M: Certainly. I'll put a “fragile” sticker on each side.`,`depend on=tùy vào; fragile=dễ vỡ; mark=đánh dấu`,
`Where is the conversation taking place?|At a shipping office|At an airport~Không có chuyến bay|At a glass factory~Thủy tinh là đồ trong hộp|At a travel agency~Hộp gửi đi Toronto, không phải cô đi|Cô gửi một cái hộp và hỏi giá.
Look at the graphic. How much will the woman most likely pay?|$32|$55~Đây là giá một ngày|$18~Dịch vụ năm ngày, sẽ trễ|$11~Dịch vụ mười ngày, sẽ trễ|Anh khuyên dịch vụ hai ngày, bảng ghi 32 đô.
What will the man do?|Attach some stickers|Open the box~Không nhắc mở hộp|Weigh a package~Không nhắc cân|Call Toronto~Không nhắc gọi|Anh dán nhãn “fragile” lên từng mặt hộp.`,`Delivery Options

One day: $55
Two days: $32
Five days: $18
Ten days: $11`);
C(3,`M: Let's decide which speaker to invite for the staff training day.
W: Well, communication was the topic last year, so let's choose something different.
M: How about the one on managing time? Everyone says they're too busy.
W: I like that. But that session is in the afternoon, and half the team has a client call at two.
M: We could move the call to the morning.
W: OK. I'll e-mail the client and ask.`,`session=buổi; invite=mời; topic=chủ đề`,
`What are the speakers planning?|A training event|A client dinner~Khách chỉ có cuộc gọi|A product launch~Không nhắc sản phẩm|An office move~Dời cuộc gọi, không dời văn phòng|“Staff training day” = ngày đào tạo nhân viên.
Look at the graphic. Who will the speakers most likely invite?|Dana Whitlock|Ravi Menon~Ông nói về giao tiếp, chủ đề năm ngoái|Elise Fournier~Bà nói về viết báo cáo|George Asante~Ông nói về an toàn|Họ chọn chủ đề quản lý thời gian, bảng ghi Dana Whitlock.
What will the woman do next?|Write to a client|Reserve a room~Không nhắc phòng|Print a schedule~Không nhắc in|Call a speaker~Cô viết cho khách trước|Cô gửi email xin dời cuộc gọi sang buổi sáng.`,`Available Speakers

Ravi Menon: Clear Communication
Dana Whitlock: Managing Your Time
Elise Fournier: Writing Better Reports
George Asante: Safety at Work`);
C(3,`W: This is the maintenance office. How can I help?
M: Hi, this is Aaron on the sixth floor. The air conditioner is making a strange noise again.
W: Again? We replaced a part in that unit just last month.
M: I know. It's not broken, but it's hard to talk on the phone with that sound.
W: I understand. I'll send Nikolai up, but he's working on an elevator right now. It may take an hour.
M: That's fine. I can work in the meeting room until then.`,`maintenance=bảo trì; noise=tiếng ồn; replace=thay`,
`Why is the man calling?|A machine is noisy.|A phone is broken.~Anh khó nói chuyện vì ồn, điện thoại không hỏng|An elevator has stopped.~Thang máy là việc Nikolai đang làm|A room is locked.~Không nhắc khóa|Máy lạnh phát ra tiếng lạ.
What does the woman say happened last month?|A part was replaced.|A new employee was hired.~Không nhắc|The office was painted.~Không nhắc|A bill was paid.~Không nhắc|“We replaced a part in that unit just last month.”
What does the man say he will do?|Use a different room|Leave work early~Anh vẫn làm việc|Repair the unit himself~Nikolai sẽ lên|Call back in an hour~Anh chỉ chờ|Anh làm việc ở phòng họp trong lúc chờ.`);

C(4,`W: Good morning, shoppers, and welcome to Fairmont Grocery. Today only, all fresh fruit is twenty percent off. And don't forget to visit our new coffee bar near the entrance, where you can try a free sample of our own house blend. Our store will close one hour early this evening, at eight o'clock, so that our staff can count the stock. Thank you for shopping at Fairmont.`,`sample=mẫu thử; entrance=lối vào; stock=hàng tồn`,
`Where is the announcement being made?|At a supermarket|At a coffee factory~Quầy cà phê nằm trong cửa hàng|At a farm~Trái cây được bán, không trồng|At a train station~Không nhắc tàu|“Shoppers” và “Fairmont Grocery” cho biết là siêu thị.
What can listeners receive for free?|A drink sample|Some fruit~Trái cây giảm 20%, không miễn phí|A shopping bag~Không nhắc túi|A parking ticket~Không nhắc đỗ xe|Được nếm thử cà phê miễn phí.
Why will the store close early?|Employees will count products.|A holiday is being celebrated.~Không nhắc ngày lễ|Repairs will be made.~Không nhắc sửa chữa|The weather is bad.~Không nhắc thời tiết|Đóng cửa sớm để nhân viên kiểm hàng.`);
C(4,`M: Hi, Ms. Kaur. This is Dennis from Pinewood Auto Repair. I've looked at your car, and the good news is that the engine is fine. The noise was coming from a loose belt, which I've already tightened. However, your back tires are quite worn. I'd recommend changing them before your trip to the mountains. We have the right size here, and I could do it this afternoon. Please call me back before three to let me know.`,`engine=động cơ; loose=lỏng; tire=lốp xe; worn=mòn`,
`Who is the speaker?|A mechanic|A travel agent~Chuyến đi là của khách|A car salesperson~Ông sửa xe, không bán xe|A taxi driver~Không nhắc taxi|Ông gọi từ tiệm sửa xe và đã siết dây đai.
What does the speaker recommend?|Replacing some tires|Buying a new car~Động cơ vẫn tốt|Canceling a trip~Ông chỉ khuyên thay lốp trước chuyến đi|Checking the engine~Động cơ đã kiểm tra rồi|Lốp sau đã mòn, nên thay.
What should the listener do by three o'clock?|Return a call|Pick up a car~Không hẹn giờ lấy xe|Send a payment~Không nhắc trả tiền|Order a part~Tiệm có sẵn lốp|“Please call me back before three.”`);
C(4,`W: Welcome to the Marlow Glass Museum. My name is Beatrice, and I'll be your guide. Our tour lasts about forty-five minutes and ends at the workshop, where you'll see an artist make a glass vase by hand. Please don't touch any of the objects, as many are over two hundred years old. You're welcome to take pictures, but please turn off your flash. Now, if you'll follow me, we'll begin in the Blue Gallery.`,`guide=hướng dẫn viên; vase=bình hoa; object=hiện vật; gallery=phòng trưng bày`,
`What will listeners see at the end of the tour?|A demonstration|A film~Không nhắc phim|A garden~Không nhắc vườn|A gift shop~Không nhắc cửa hàng|Cuối tour có nghệ nhân làm bình thủy tinh bằng tay.
What are listeners asked to do?|Avoid using a flash|Speak quietly~Không nhắc nói nhỏ|Leave their bags~Không nhắc túi|Stay for two hours~Tour chỉ 45 phút|Được chụp ảnh nhưng phải tắt đèn flash.
What does the speaker say about the objects?|Many are very old.|Some are for sale.~Không nhắc bán|They were made by students.~Không nhắc|They are all blue.~Blue là tên phòng trưng bày|Nhiều món trên hai trăm năm tuổi.`);
C(4,`M: Before we finish, I have one more item. As you know, we've been testing the new scheduling software in the Denver office. The results are excellent. Staff there spend thirty percent less time planning shifts. So, starting in March, all of our offices will use it. I know that learning a new system takes time. That's why Hannah has prepared a set of short videos. Please watch the first two before our next meeting.`,`schedule=xếp lịch; shift=ca làm; test=thử nghiệm`,
`What is the speaker mainly discussing?|A new computer program|An office move to Denver~Denver là nơi thử nghiệm|A change in salaries~Không nhắc lương|A hiring plan~Không nhắc tuyển người|Phần mềm xếp lịch mới.
What benefit does the speaker mention?|It saves time.|It is free.~Không nhắc giá|It improves safety.~Không nhắc an toàn|It attracts customers.~Không nhắc khách|Nhân viên mất ít hơn 30% thời gian xếp ca.
What are listeners asked to do before the next meeting?|Watch some videos|Write a report~Không nhắc báo cáo|Test a product~Việc thử đã xong ở Denver|Visit an office~Không nhắc đi thăm|Xem hai video đầu tiên cô Hannah làm.`);
C(4,`W: This is Carla Jensen with your local traffic report. Drivers heading downtown should expect delays on Route 9 this morning. A truck has spilled its load of apples near the Grove Street exit. No one was hurt, but two lanes are closed while crews clear the road. If you can, take Harbor Road instead. The road should be open again by ten. I'll be back in fifteen minutes with another update.`,`delay=sự chậm trễ; spill=làm đổ; lane=làn đường; exit=lối ra`,
`What caused a problem on Route 9?|Fruit fell from a truck.|A bridge was damaged.~Không nhắc cầu|Trees blocked the road.~Táo chứ không phải cây|A traffic light failed.~Không nhắc đèn|Xe tải làm đổ táo ra đường.
What does the speaker suggest?|Using another road|Leaving after noon~Đường thông lại lúc mười giờ|Taking a bus~Không nhắc xe buýt|Calling the police~Không nhắc|Đi Harbor Road thay thế.
When will the speaker give the next report?|In fifteen minutes|At ten o'clock~Đó là giờ thông đường|In nine minutes~Chín là số tuyến đường|This evening~Cô sẽ quay lại rất sớm|“I'll be back in fifteen minutes.”`);
C(4,`M: Thank you all for coming to celebrate Yolanda Pierce, who is retiring after thirty-one years. When Yolanda joined us, this company had only eight employees. She designed our very first product, the folding garden chair that we still sell today. Many of you learned your jobs from her. And who could forget the cakes she brings on Fridays? Yolanda, we've made a book of photos and messages for you. Please come up and say a few words.`,`retire=nghỉ hưu; design=thiết kế; fold=gấp; message=lời nhắn`,
`What event is taking place?|A retirement party|A product launch~Sản phẩm đầu tiên đã có từ lâu|A job interview~Không phỏng vấn ai|A cooking contest~Bánh chỉ là kỷ niệm|Mừng cô Yolanda nghỉ hưu sau 31 năm.
What did Ms. Pierce design?|A chair|A book of photos~Quà đồng nghiệp tặng cô|An office~Không nhắc|A garden~Ghế dùng trong vườn|Ghế gấp dùng ngoài vườn.
What will most likely happen next?|Ms. Pierce will speak.|A cake will be served.~Không nhắc dọn bánh|A photo will be taken.~Ảnh đã nằm trong sách|New employees will be introduced.~Không nhắc|Ông mời cô lên nói vài lời.`);
C(4,`W: Are you tired of carrying heavy bags up the stairs? Meet the StepCart, the shopping cart that climbs with you. Its special wheels roll easily over steps and curbs, and it folds flat to fit behind a door. The StepCart holds up to thirty kilograms. Order this month at stepcart.example, and we'll include a rain cover at no extra charge. The StepCart: let the wheels do the work.`,`stairs=cầu thang; wheel=bánh xe; flat=phẳng; at no extra charge=không tính thêm tiền`,
`What is being advertised?|A cart|A raincoat~Tấm che mưa là quà tặng|An elevator~Không nhắc thang máy|A delivery service~Không nhắc giao hàng|StepCart là xe kéo đi chợ.
What is special about the product?|It can move over steps.|It has a motor.~Không nhắc động cơ|It comes in many colors.~Không nhắc màu|It is made of wood.~Không nhắc chất liệu|Bánh xe đặc biệt lăn được qua bậc thang.
What is offered this month?|A free accessory|A lower price~Giá không đổi|A longer guarantee~Không nhắc bảo hành|Free lessons~Không nhắc|Tặng kèm tấm che mưa, là một phụ kiện.`);
C(4,`M: Hello, everyone. I'm Dr. Fen, and I run the sleep research program here at the university. Today I'd like to share what we learned from a study of four hundred office workers. We asked them to stop looking at their phones one hour before bed. After two weeks, most of them fell asleep faster and felt better at work. Now, you may be thinking, “Only two weeks?” It's true. That's why we're starting a longer study in the spring, and we're looking for volunteers.`,`research=nghiên cứu; study=nghiên cứu; volunteer=tình nguyện viên; fall asleep=ngủ thiếp đi`,
`Who is the speaker?|A researcher|A phone designer~Điện thoại là thứ được khuyên tránh|An office manager~Người tham gia là dân văn phòng|A bookstore owner~Không nhắc sách|Ông điều hành chương trình nghiên cứu giấc ngủ.
What did people in the study do?|They avoided using their phones at night.|They exercised more.~Không nhắc tập thể dục|They changed jobs.~Không nhắc|They drank less coffee.~Không nhắc cà phê|Họ ngừng xem điện thoại một giờ trước khi ngủ.
Why does the speaker say, “Only two weeks?”|To recognize a weakness of the study|To complain about a deadline~Không có hạn chót|To announce a vacation~Không nhắc nghỉ|To correct a mistake~Con số hai tuần là đúng|Ông đoán người nghe thấy quá ngắn, rồi nói sẽ làm nghiên cứu dài hơn.`);
C(4,`W: Hi, team. Here's the plan for moving to our new office. The movers will come twice. They'll take the furniture from the second floor first. Please pack your own desk items by five o'clock the day before your floor moves. Boxes are in the supply room. Write your name and new room number on each one. The fourth floor will move last, because the computer servers are there and we need them running as long as possible.`,`mover=nhân viên chuyển nhà; pack=đóng gói; server=máy chủ`,
`What are the listeners asked to write on boxes?|Their names|A phone number~Không nhắc|The date~Không nhắc ghi ngày|A list of contents~Không nhắc|Ghi tên và số phòng mới.
Look at the graphic. When should workers on the third floor finish packing?|On June 9|On June 10~Đó là ngày tầng ba chuyển, đóng gói phải xong trước một ngày|On June 8~Đó là ngày tầng hai chuyển|On June 14~Đó là ngày tầng bốn chuyển|Tầng ba chuyển ngày 10/6, đóng gói phải xong trước đó một ngày: 9/6.
Why will the fourth floor move last?|Important equipment is located there.|It has the most furniture.~Không so số đồ đạc|Its workers are on vacation.~Không nhắc|The elevator is being repaired.~Không nhắc|Máy chủ đặt ở đó và cần chạy càng lâu càng tốt.`,`Moving Schedule

Second floor: June 8
Third floor: June 10
Fourth floor: June 14`);
C(4,`M: You're listening to Small Business Hour. My guest today is Tamsin Boyle, who turned her grandmother's soup recipes into a company with three restaurants. In a moment, she'll tell us how she borrowed the money for her first kitchen, and why she says that decision was the hardest one she ever made. Later in the program, we'll take your calls. But first, here's a quick look at the weather.`,`guest=khách mời; recipe=công thức nấu ăn; borrow=vay; decision=quyết định`,
`Who is Tamsin Boyle?|A restaurant owner|A radio host~Người nói mới là người dẫn|A bank manager~Cô là người đi vay|A weather reporter~Thời tiết là mục tiếp theo|Cô lập công ty có ba nhà hàng.
What will Ms. Boyle talk about?|Getting a loan|Writing a cookbook~Công thức của bà, không nhắc viết sách|Growing vegetables~Không nhắc trồng rau|Selling a house~Không nhắc|Cô kể chuyện vay tiền mở bếp đầu tiên.
What will listeners hear next?|A weather report|A song~Không nhắc nhạc|Telephone calls~Phần này ở cuối chương trình|An advertisement~Không nhắc|“First, here's a quick look at the weather.”`);
D.end(100)})();
