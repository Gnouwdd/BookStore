-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th3 28, 2025 lúc 05:07 PM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `book_store`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `books`
--

CREATE TABLE `books` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `author` varchar(255) DEFAULT NULL,
  `category_id` int(11) DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `stock` int(11) DEFAULT 0,
  `description` text DEFAULT NULL,
  `cover_image` varchar(255) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `books`
--

INSERT INTO `books` (`id`, `title`, `author`, `category_id`, `price`, `stock`, `description`, `cover_image`, `created_at`, `updated_at`) VALUES
(19, '\"Netflix Sẽ Không Bao Giờ Thành Công Đâu!\"', 'Marc Randolph', 1, 220000.00, 50, 'NETFLIX - Sẽ Không Bao Giờ Thành Công Đâu!\r\n\r\nTháng 3 này, RIO Book và Hashtag Business Vietnam mang tới độc giả một câu chuyện kinh doanh với những gam màu tươi sáng đầy cảm hứng và sự tích cực. \r\n\r\n“NETFLIX - Sẽ không bao giờ thành công đâu!” kể lại một cách chân thật nhất hành trình biến ý tưởng thành hiện thực của dịch vụ xem phim trực tuyến lớn nhất hiện nay. \r\n\r\nCuốn tự truyện được viết dựa trên hồi ức của Marc Randolph - nhà đồng sáng lập và CEO đầu tiên của Netflix sẽ đem đến cho chúng ta những câu chuyện kinh doanh sâu sắc nhất, minh chứng cho việc bất cứ ai có khả năng, đủ bản lĩnh và quyết tâm đều có thể thay đổi thế giới với chỉ một ý tưởng.\r\n\r\nĐừng bỏ lỡ:\r\n\r\n- Cuốn sách đầu tiên kể về hành trình xây dựng Netflix tại Việt Nam và cũng là cuốn tự truyện đầu tiên trong tủ sách RIO Book. Được biên dịch từ cuốn sách gốc \"That will never work\".\r\n\r\n- Những những bài học kinh doanh sâu sắc xoay quanh hành trình hiện thực hóa ý tưởng, tìm kiếm đội ngũ, xây dựng văn hóa, kêu gọi vốn, vượt qua khủng hoảng,... được đúc rút từ câu chuyện khởi nghiệp kinh điển ở Thung lũng Silicon.\r\n\r\n- Bằng giọng văn khiêm nhường và đầy hóm hỉnh của Marc Randolph, cuốn sách như những thước phim quay ngược đưa bạn đọc ngồi trước màn hình, lắng nghe và ngắm nhìn những thăng trầm, vấp ngã, cách ông cùng đội ngũ của mình biến một ý tưởng được xem là “Sẽ không bao giờ thành công đâu!” trở thành một công ty đang cải tổ lại cả nền công nghiệp điện ảnh toàn cầu.\r\n\r\nThông tin chi tiết\r\nMã hàng    8936170870216\r\nTên Nhà Cung Cấp    Rio Book\r\nTác giả    Marc Randolph\r\nNgười Dịch    Hoàng Long\r\nNXB    NXB Dân Trí\r\nNăm XB    2023\r\nNgôn Ngữ    Tiếng Việt\r\nTrọng lượng (gr)    560\r\nKích Thước Bao Bì    14.5 x 20.5 cm\r\nSố trang    548\r\nHình thức    Bìa Mềm', '/uploads/1742580488713-901598142.jpg', '2025-03-21 15:15:10', '2025-03-21 18:08:08'),
(20, 'Tự Chữa Lành Cảm Xúc Xấu-Cẩm Nang Phục Hồi Cho Các Nhóm Nhạy Cảm Cao', 'Lưu Huệ Thừa – Dư Nhất', 1, 107000.00, 50, 'Nhịp sống ngày nay, tuy nhiều người đã có một cuộc sống vật chất phong phú, nhưng họ thường bị cản trở bởi các vấn đề tình cảm và không thể đạt được hạnh phúc thực sự. Lý do là vì chúng ta chưa học được cách đúng đắn để đối phó với những cảm xúc xấu.\r\n\r\nKhi những vết thương tâm lý cũ vẫn còn dai dẳng từ thuở ấu thơ, thì vài vết trầy xước mới lại đang chất chồng trong sự trống rỗng choán lấy niềm vui sống, để rồi ta âu lo: “Liệu mình có đủ tốt để xứng đáng nhận lấy hạnh phúc?” \r\n\r\nTự chữa lành cảm xúc xấu được chia thành 10 chương với nhiều phương pháp thực tế từ nhận biết cảm xúc đến quản lý cảm xúc, đồng thời giải thích chi tiết cách giải quyết các tâm trạng xấu khác nhau từ quan điểm tâm lý. Những phương pháp xoa dịu và “làm bạn” với cảm xúc sâu thẳm đồng hành cùng bạn trong hành trình “kháng thương” - một điều cần thiết để rửa trôi những bất an đang che phủ việc yêu bản thân của mỗi người. Hãy bắt đầu tìm ra gốc rễ của nỗi buồn vô tận trong lòng, học cách mở rộng góc nhìn của mình với thế gian, biết chấp nhận sự đời chẳng thể hoàn mỹ, hiểu sự khoan thứ là cao cả, để rồi quẳng gánh bi quan và cho mình hy vọng rằng một ngày nào đó, đằng sau những con sóng cảm xúc ấy là một trái tim được chữa lành. \r\n\r\nVề tác giả:\r\n\r\nLưu Huệ Thừa: người nổi tiếng giỏi giao tiếp trong công việc và cuộc sống. Thích nói chuyện, thích bày tỏ, luôn tin rằng ngôn ngữ mang trong mình sức mạnh to lớn. Cực kỳ hứng thú và có sự hiểu biết sâu rộng với việc thuyết trình, đàm phán, thuyết phục người khác. Tác giả của: Có biết nói chuyện không thế: dạy bạn bản lĩnh của người dẫn dắt chuyện, Năng lực giao tiếp: bắt đầu từ câu chào.\r\n\r\nDư Nhất: là nhà văn chuyên nghiệp. Người có kinh nghiệm viết phong phú, vô cùng quan tâm đến các khóa học về cảm xúc, tâm lý, thích giao lưu với độc giả, truyền bá những kiến thức hữu ích và thú vị thông qua trang sách.\r\n\r\nTác giả: Lưu Huệ Thừa – Dư Nhất\r\n\r\nDịch giả: Huyền Hiếu Khương\r\n\r\nThể loại: Tâm lý – Kỹ năng\r\n\r\nThương hiệu: Merry Go Round\r\n\r\nKhổ: 14,5x20 cm\r\n\r\nSố trang: 252 trang\r\n\r\nNhà Xuất Bản: Thế Giới\r\n\r\nGiá bìa: 119.000 đồng\r\n\r\nMã công ty: 8935325021534\r\n\r\nMã ISBN: 978-604-365-446-2\r\n\r\nNgày phát hành: 06/07/2024\r\n\r\nLoại bìa:  Bìa mềm', '/uploads/1742579941948-739845110.jpg', '2025-03-21 17:59:01', '2025-03-21 17:59:01'),
(21, '“Bách Khoa” Giải Tỏa Căng Thẳng - 50+ Giải Pháp Gạt Bỏ Mọi Lo Lắng, Muộn Phiền Và Mệt Mỏi Trong Cuộc Sống', 'Shion Kabasawa', 11, 150000.00, 50, '“Bách Khoa” Giải Tỏa Căng Thẳng - 50+ Giải Pháp Gạt Bỏ Mọi Lo Lắng, Muộn Phiền Và Mệt Mỏi Trong Cuộc Sống\r\n\r\nSự căng thẳng không hoàn toàn xấu nhưng là tiền đề cho những căn bệnh tâm lý ở con người. Chúng ta mải mê đuổi theo thứ gọi là “thành công” để rồi kiệt sức với những kỳ vọng kiểu mẫu. Đâu là lối thoát cho chúng ta, khi phải sống chung với sự căng thẳng ngày qua ngày?\r\n\r\nCơ chế hoạt động lành mạnh của “căng thẳng”, cái giá đắt phải trả cho thói quen sống quên mình, phương pháp điều chỉnh áp lực đơn giản, câu chuyện khi “bạn không còn muốn sống nữa” và một chút dũng cảm để bạn tận hưởng cuộc sống… tất cả được trình bày trong “Bách khoa” giải tỏa căng thẳng một cách trực diện và thực tế.\r\n\r\nDựa trên kinh nghiệm của tác giả với tư cách là một bác sĩ tâm thần, cuốn sách sẽ trình bày những lập luận khoa học đối với các vấn đề mà mọi người đều cảm thấy căng thẳng: mối quan hệ con người, đời sống riêng tư, công việc, sức khỏe tâm thần… và đưa ra những bí quyết loại bỏ muộn phiền thực tế và có hiệu quả cao.\r\n\r\nNền tảng của hạnh phúc là tâm trí được ở trong trạng thái không căng thẳng và lo lắng. Chỉ khi bạn có một cơ thể khỏe mạnh và một tinh thần thư giãn, bạn mới thực sự đang sống mà thôi.\r\n\r\nVề tác giả:\r\n\r\nKabasawa Shion sinh năm 1965 tại Sapporo. Tốt nghiệp Đại học Y khoa Sapporo năm 1991. Từ năm 2004, ông tiếp tục học tập tại Đại học Illinois ở Chicago trong ba năm. Sau khi trở về Nhật Bản, ông thành lập Viện Tâm lý học Kabasawa. Là một nhà văn, đồng thời cũng là một nhà tâm thần học, ông đã truyền bá rộng rãi những kiến thức, kinh nghiệm và thông tin về sức khỏe tinh thần, khoa học bộ não, tâm thần học một cách dễ hiểu tới hàng nghìn người thông qua kênh Youtube cá nhân và qua hơn ba mươi cuốn sách đã xuất bản của mình.\r\n\r\nHiện ông đang hoạt động với tư cách là bác sĩ tâm thần có năng suất cao nhất ở Nhật Bản.\r\n\r\nMã hàng    8935325019623\r\nTên Nhà Cung Cấp    AZ Việt Nam\r\nTác giả    Shion Kabasawa\r\nNgười Dịch    Millie\r\nNXB    Thế Giới\r\nNăm XB    2024\r\nNgôn Ngữ    Tiếng Việt\r\nTrọng lượng (gr)    250\r\nKích Thước Bao Bì    20 x 14.5 x 1.1 cm\r\nSố trang    238\r\nHình thức    Bìa Mềm', '/uploads/1742580131503-123413298.jpg', '2025-03-21 18:02:11', '2025-03-21 18:02:11'),
(22, '\"Của Tớ, Của Tớ, Của Tớ\" Nhím Nói Chẳng Chần Chờ', 'Quảng Văn', 12, 90000.00, 50, 'GIỚI THIỆU NỘI DUNG Hôm nay Nhím đến nhà Alfie. Alfie vui vẻ rủ Nhím chơi đồ chơi cùng mình. Nhưng hễ thấy đồ chơi của Alfie, Nhím liền bảo rằng: “CỦA TỚ!”, từ đàn mộc cầm, tàu vũ trụ, đến quả bóng, hay người máy... Nhím đã giành lấy mọi thứ của Alfie. “Được thôi! Chẳng chơi với cậu nữa” Alfie nói. Thế rồi cậu để lại hết đồ chơi cho Nhím và ra ngoài khám phá. Giờ đây, Nhím có thể chơi với tất cả đồ chơi. Thế nhưng cậu lại cảm thấy chúng không còn vui như trước. Trong khi đó, Alfie lại đang thỏa sức vui đùa tại vùng đất lạ Kaboo.', '/uploads/1742580296150-415287684.jpg', '2025-03-21 18:04:56', '2025-03-21 18:04:56'),
(23, '   \"One Story A Day – 365 Câu Chuyện Truyền Cảm Hứng Và Giáo Dục Nhân Cách [Cuốn 9]. Tặng Kèm File Nghe\"', 'HG Books', 11, 50000.00, 50, 'Đây được coi là “bộ sách mang lại lợi ích suốt đời cho người đọc”, một bộ sách lưu truyền qua thế hệ bởi nó được biên soạn bởi các chuyên gia giáo dục hàng đầu Canada. One Story a Day là 365 câu chuyện tương ứng với 365 ngày trong một năm về các chủ đề gần gũi trong cuộc sống hằng ngày, được kể lại một cách cực kỳ khoa học và sinh động. Lồng vào đó là lượng kiến thức khổng lồ dành cho các bạn nhỏ về tự nhiên, khoa học, lịch sử, trái đất, vũ trụ …', '/uploads/1742580362038-936110211.jpg', '2025-03-21 18:06:02', '2025-03-21 18:06:02'),
(24, 'Hôm Nay Mình Vẫn Sống Tốt', 'Go Eun Ji', 11, 144000.00, 50, 'Hôm Nay Mình Vẫn Sống Tốt - Gửi Bạn Cái Ôm Ấm Áp Sau Ngày Dài Mệt Nhọc Từ Gấu Chữa Lành Ggongdal\r\n\r\nSự trở lại của chú gấu chữa lành Ggongdal!\r\n\r\nPhần 2 của cuốn sách tranh được yêu thích “Chúc bạn một ngày ấm áp” đã sẵn sàng bước đến và xoa dịu trái tim bạn!\r\n\r\nLàm người trưởng thành quả thật không dễ dàng: chúng ta chạy ngược xuôi lo cơm áo gạo tiền, loay hoay trong những mối quan hệ, vấp ngã, đánh mất rồi tìm lại chính mình, mải đi tìm cái mà người ta gọi là “hạnh phúc”... Trong vòng xoáy không ngơi nghỉ đó, có lẽ chúng ta ai cũng cần một câu “thần chú” để động viên và neo giữ chính mình - “Hôm nay mình vẫn sống tốt!”.\r\n\r\n“Hôm nay mình vẫn sống tốt” cũng là tựa đề cuốn sách đánh dấu sự trở lại của chú gấu Ggongdal cùng những người bạn. Cũng giống như phần trước đó, “Chúc bạn một ngày ấm áp”, cuốn sách lần này sẽ mang đến cho bạn những trang tranh minh họa đáng yêu và những đoạn hội thoại, lời nhắn nhủ ấm lòng, với hy vọng giúp bạn cảm thấy được an ủi và thấu hiểu. Không nói về những vấn đề to tát, chú gấu Ggongdal đóng vai trò như một người bạn luôn bên cạnh lắng nghe và cho lời khuyên, khích lệ, giúp bạn nhận ra mình đã cố gắng rất nhiều và xứng đáng được yêu thương. Đặc biệt, sách còn có những trang “Câu hỏi/nhiệm vụ hôm nay”, gợi mở bạn đọc khám phá bản thân và tìm thấy sự cân bằng trong cuộc sống.\r\n\r\nHy vọng rằng khi đọc “Hôm nay mình vẫn sống tốt”, bạn sẽ cảm nhận được hơi ấm từ những lời động viên của Ggongdal, cảm thấy được thấu hiểu và nhận ra rằng bạn không hề cô độc trên hành trình này.\r\n\r\n“Cậu lựa chọn thế nào cũng được.\r\n\r\nChỉ cần tin tưởng vào chính mình\r\n\r\nVà nghe theo lời trái tim mách bảo\r\n\r\nỞ nơi đó, sẽ có đáp án cho cậu.”\r\n\r\nSách được phát hành bởi thương hiệu sách trẻ Wavebooks với sứ mệnh trở thành người bạn đồng hành tin cậy cho quá trình phát triển kỹ năng và tâm hồn người Việt trẻ.\r\n\r\nVề tác giả Go Eun Ji:\r\n\r\nChuyên gia trị liệu tâm lý thông qua tư vấn và vẽ tranh.\r\n\r\nTốt nghiệp đại học và sau đại học chuyên ngành tư vấn tâm lý trẻ em tại Đại học Nữ sinh Sookmyung.\r\n\r\nVới mong muốn lắng nghe và ôm trọn lấy trái tim của những bệnh nhân ngồi trước mặt mình, cô đã sáng tạo hình tượng nhân vật gấu chữa lành Ggongdal. Cô thường đăng tải các mẩu truyện ngắn trên tài khoản Instagram “Gấu chữa lành Ggongdal được vẽ bởi chuyên gia tâm lý”.\r\n\r\nThông tin chi tiết\r\nMã hàng	\r\n8935325026874\r\n\r\nTên Nhà Cung Cấp	\r\nAZ Việt Nam\r\n\r\nTác giả	\r\nGo Eun Ji\r\n\r\nNgười Dịch	\r\nLê Thùy Dung\r\n\r\nNXB	\r\nThế Giới\r\n\r\nNăm XB	\r\n2025\r\n\r\nNgôn Ngữ	\r\nTiếng Việt\r\n\r\nTrọng lượng (gr)	\r\n260\r\n\r\nKích Thước Bao Bì	\r\n19 x 13 x 1.2 cm\r\n\r\nSố trang	\r\n244\r\n\r\nHình thức	\r\nBìa Mềm', '/uploads/1742580608196-57703847.jpg', '2025-03-21 18:10:08', '2025-03-21 18:10:08'),
(25, 'Khách Sạn Sau Song Sắt', 'Curtis Dawkins', 13, 109000.00, 50, 'Khách Sạn Sau Song Sắt\r\n\r\n“KHÁCH SẠN SAU SONG SẮT” - Câu chuyện ám ảnh về những kẻ bị xã hội ruồng bỏ, sống trong thế giới ngục tù “xa hoa và tráng lệ”\r\n\r\nNhà tù là một nơi tồn tại khắc nghiệt, mọi thứ được vận hành theo quy tắc riêng, khác hoàn toàn so với thế giới bên ngoài. Không chỉ giam giữ con người về mặt thể xác, song sắt còn thử thách tinh thần, làm hao mòn những giấc mơ và buộc người ta phải thích nghi để sinh tồn.\r\n\r\n“Khách sạn sau song sắt” là tuyển tập bao gồm 14 truyện ngắn về cuộc sống trong tù của Curtis Dawkins - một cử nhân MFA về viết tiểu thuyết, đồng thời là kẻ giết người bị kết án chung thân. Trong cuốn sách đầy ám ảnh này, ông sẽ mô tả cuộc sống của chính mình và những người bạn tù bằng góc nhìn méo mó, tâm hồn khao khát tự do đến cháy bỏng.\r\n\r\n“Nó là một căn phòng nhỏ và dài lúc nào cũng nóng nực vì thân nhiệt của tù nhân, có mùi như cao su tổng hợp đang phân hủy.”\r\n\r\nĐộc giả sẽ được bước chân vào một hố sâu tăm tối, nơi bóng đêm nuốt chửng mọi hy vọng, biến con người trở thành những thực thể méo mó, bị nghiền nát bởi chính các luật lệ ngầm. Những cuộc giao dịch, trao đổi mua bán chất cấm được diễn ra ngay dưới mũi của cai ngục. Những kẻ mạnh kiểm soát kẻ yếu, tội phạm đặc biệt nguy hiểm lại trở thành “ông trùm”, “ngôi sao” của trại giam. Những thói quen, sở thích lập dị giúp cho tù nhân thoát khỏi sự nhàm chán, lặp đi lặp lại mỗi ngày…\r\n\r\nChân thực đến ngột ngạt, “Khách sạn sau song sắt” không chỉ vẽ lên một bức chân dung địa ngục trần gian “xa hoa và tráng lệ” mà còn bóc tách sự thật trần trụi về những kẻ bị xã hội ruồng bỏ. Dẫu lầm đường lạc lối, cô đơn, đau khổ nhưng họ vẫn luôn giữ cho bản thân một tâm hồn còn sống, bất chấp những thách thức phải đối mặt. Ngục tù cũng giống như góc khuất trong tâm hồn con người - ánh sáng và bóng tối sẽ luôn song hành, không thể phân định hay tách rời.', '/uploads/1742580690503-125676286.jpg', '2025-03-21 18:11:30', '2025-03-21 18:11:30'),
(26, 'Sức Hút Của Sự Tập Trung - Việc Khó Nhất, Làm Đầu Tiên', 'Scott Allan', 11, 134000.00, 50, '-    Bạn loay hoay trong mớ hỗn độn vì trì hoãn những việc quan trọng.\r\n-    Bạn hoang mang trong sự “vô kỷ luật” và cứ thế trôi qua ngày.\r\n-    Bạn lo lắng, bất lực vì chẳng đạt được mục tiêu nào.\r\n\r\nThói quen né tránh những công việc khó khăn đã trở nên quen thuộc tới độ bạn cảm thấy bị mắc kẹt trong những hậu quả nó gây ra. Giống như một kẻ nghiện vật chất thoát khỏi những cơn đói thuốc, bạn trầy trật ép mình phải hoàn thành những nhiệm vụ quan trọng nhất trước tiên.\r\n\r\nBởi vậy mà đã đến lúc bạn cần bẻ gãy nỗi sợ hành động, học cách kiểm soát sự sao nhãng và tập trung vào các đầu việc “số 1” trong ngày, thay vì dồn toàn bộ năng lượng để tỏ vẻ bận rộn nhưng chẳng thực sự chú tâm vào việc gì. \r\n\r\nSỨC HÚT CỦA SỰ TẬP TRUNG vạch ra lộ trình bài bản giúp bạn xóa bỏ cảm giác quá tải cùng những lo lắng không tên với 22 chiến lược hành động cụ thể và công thức “Giải quyết việc khó đầu tiên”, nhờ đó bạn sẽ xác định được rõ mục tiêu quan trọng và thẳng băng tiến tới vạch đích.\r\nViệc hôm nay chớ để ngày mai. Nếu sự trì hoãn – thói quen để lại những việc đòi hỏi sự quan tâm ngay lập tức – đang tác động tiêu cực lên cuộc sống của bạn, cuốn sách này sẽ dẫn lối cho bạn vượt qua thói quen ấy và giành lại cuộc đời mình, theo cách chậm nhưng chắc.\r\nĐừng để sự trì hoãn chiến thắng. Bạn chịu trách nhiệm hoàn toàn trong việc lật ngược tình thế và nó bắt đầu từ việc bước ra đường mỗi ngày với chủ đích trở thành phiên bản tốt nhất của chính mình.\r\nVề tác giả: \r\nScott Allan là tác giả ăn khách xuyên quốc gia với hơn 25 tựa sách được xuất bản bằng 7 thứ tiếng. Các tác phẩm của Allan bao quát các chủ đề phát triển cá nhân và phát triển bản thân. Các tác phẩm đáng chú ý của anh gồm Fall Big (tạm dịch: Thất bại lớn), Undefeated (tạm dịch: Bất khả chiến bại) và Do The Hard Things First (Sức hút của sự tập trung).\r\nVới tư cách là một cựu chuyên viên đào tạo nhân viên doanh nghiệp tại Nhật Bản và là nhà chiến lược Tư duy Chuyển đổi, Scott Allan đã dành hơn 10.000 giờ đồng hồ để nghiên cứu và giảng dạy về kỹ năng làm chủ bản thân cũng như đào tạo các nhà lãnh đạo.\r\nVới niềm đam mê không ngừng nghỉ dành cho việc giảng dạy, xây dựng các kỹ năng sống quan trọng và truyền cảm hứng cho mọi người trên toàn thế giới để họ nắm quyền kiểm soát cuộc đời mình, Scott Allan kiên tâm với lộ trình phát triển bản thân không lung lay và không ngừng nghỉ.\r\n\r\nTác giả: Scott Allan\r\n\r\nDịch giả: Quacakidieu\r\n\r\nThể loại: Kỹ năng\r\n\r\nThương hiệu: Being Books\r\n\r\nKhổ: 14,5x20 cm\r\n\r\nSố trang: 245 trang\r\n\r\nNhà Xuất Bản: Dân Trí\r\n\r\nGiá bìa: 129.000 đồng\r\n\r\nMã công ty: 8935325021510\r\n\r\nMã ISBN: 978-604-40-3293-1\r\n\r\nNgày phát hành: 04/07/2024\r\n\r\nLoại bìa:  Bìa mềm', '/uploads/1742580798632-694623306.jpg', '2025-03-21 18:13:18', '2025-03-21 18:13:18'),
(27, 'Bộ Ba Phép Thuật - Úm Ba La Biến Ra Nhà Sạch', 'Stephanie Dahle', 12, 51000.00, 45, 'Người Dịch    Bùi Quốc Bảo\r\nNXB    Dân Trí\r\nNăm XB    2024\r\nTrọng lượng (gr)    100\r\nKích Thước Bao Bì    26 x 19.5 x 0.2 cm\r\nSố trang    28\r\nHình thức    Bìa Mềm\r\n\r\nBộ Ba Phép Thuật - Úm Ba La Biến Ra Nhà Sạch\r\n\r\nBộ sách tranh kể về chuyến phiêu lưu trong thế giới phép thuật của gấu Hoggs cùng hai người bạn chồn Poki và thỏ Fips. Bộ ba cưỡi thảm thần, học thần chú, gặp những nhân vật có phép thuật như phù thủy, nàng tiên cá, tiên nhỏ,... Qua đó các bé học được những bài học nhỏ về lòng dũng cảm, tình bạn và việc dọn nhà rất vui!!\r\n\r\nBộ sách gồm 3 cuốn:\r\n\r\nGấu Hoggs dũng cảm\r\n\r\nÚm ba la ánh sáng hiện ra!\r\n\r\nÚm ba la biến ra nhà sạch!\r\n\r\n ', '/uploads/1742580872214-544265683.jpg', '2025-03-21 18:14:32', '2025-03-21 18:14:32'),
(28, 'Bộ Ba Phép Thuật - Gấu Hoggs Dũng Cảm', 'Stephanie Dahle', 12, 51000.00, 56, '\r\nBộ Ba Phép Thuật - Gấu Hoggs Dũng Cảm\r\n\r\nBộ sách tranh kể về chuyến phiêu lưu trong thế giới phép thuật của gấu Hoggs cùng hai người bạn chồn Poki và thỏ Fips. Bộ ba cưỡi thảm thần, học thần chú, gặp những nhân vật có phép thuật như phù thủy, nàng tiên cá, tiên nhỏ,... Qua đó các bé học được những bài học nhỏ về lòng dũng cảm, tình bạn và việc dọn nhà rất vui!!\r\n\r\nBộ sách gồm 3 cuốn:\r\n\r\nGấu Hoggs dũng cảm\r\n\r\nÚm ba la ánh sáng hiện ra!\r\n\r\nÚm ba la biến ra nhà sạch!', '/uploads/1742580921965-78662804.jpg', '2025-03-21 18:15:21', '2025-03-21 18:15:21'),
(29, 'Bộ Ba Phép Thuật - Úm Ba La Ánh Sáng Hiện Ra', ' Stephanie Dahle', 12, 51000.00, 34, 'Bộ Ba Phép Thuật - Úm Ba La Ánh Sáng Hiện Ra\r\n\r\nBộ sách tranh kể về chuyến phiêu lưu trong thế giới phép thuật của gấu Hoggs cùng hai người bạn chồn Poki và thỏ Fips. Bộ ba cưỡi thảm thần, học thần chú, gặp những nhân vật có phép thuật như phù thủy, nàng tiên cá, tiên nhỏ,... Qua đó các bé học được những bài học nhỏ về lòng dũng cảm, tình bạn và việc dọn nhà rất vui!!\r\n\r\nBộ sách gồm 3 cuốn:\r\n\r\nGấu Hoggs dũng cảm\r\n\r\nÚm ba la ánh sáng hiện ra!\r\n\r\nÚm ba la biến ra nhà sạch!', '/uploads/1742580971013-774369162.jpg', '2025-03-21 18:16:11', '2025-03-21 18:16:11'),
(30, 'Hiểu Và Ứng Dụng Nhanh - Chữa Lành Bằng Luân Xa', ' Jennie Harding', 9, 50400.00, 45, 'Hiểu Và Ứng Dụng Nhanh - Chữa Lành Bằng Luân Xa\r\n\r\nChữa bệnh qua các luân xa là một hệ thống đã được công nhận suốt hàng nghìn năm. Dù cho bạn muốn cải thiện sự khỏe mạnh của bản thân về mặt thể chất, tinh thần hay tâm linh, liệu pháp luân xa chính là chiếc chìa khóa vạn năm.\r\n\r\nCHỮA LÀNH BẰNG LUÂN XA chỉ ra vị trí và giải thích tầm quan trọng của các luân xa, cũng như những cách bạn có thể áp dụng lên luân xa để đạt được sức khỏe, sự hài hòa và hạnh phúc. Bạn sẽ khám phá ra cách xử lý các trung tâm năng lượng này để tối ưu hóa dòng năng lượng nội tâm, để thanh tẩy, khai thông và cân bằng lại bản thân. Với các bài tập yoga, thực hành tưởng tượng và thiền định cho mỗi luân xa, đây là một hướng dẫn rõ ràng và đầy cảm hứng cho bạn đọc.\r\n\r\n \r\n', '/uploads/1742581033998-869722372.jpg', '2025-03-21 18:17:14', '2025-03-21 18:17:14'),
(31, 'Tập Văn Họa Kỷ Niệm Nguyễn Du (Bản giấy dó)', 'Phương Trường Books', 1, 1000000.00, 34, 'Giới thiệu sách Tập Văn Họa Kỷ Niệm Nguyễn Du (Bản giấy dó)\r\nMột tuyển tập những dòng ngâm, bình, vịnh hay nhất về truyện Kiều và nàng Kiều\r\n11 bức tranh của 11 họa sĩ Đại học Đông Dương tên tuổi nhất nửa đầu thế kỷ XX\r\nTẬP VĂN HOẠ KỶ NIỆM NGUYỄN DU được xuất bản lần đầu tiên tại Hà Nội vào năm 1942 đã gây một tiếng vang lớn trong cả diễn đàn phê bình văn học và hội họa thời điểm bấy giờ. Điều này không chỉ bởi những giá trị quan trọng của Truyện Kiều trong lịch sử ngôn ngữ, văn hóa của dân tộc mà nó còn gắn với lịch sử phát triển của nghệ thuật minh họa và in khắc sách tại Việt Nam. Đây là tác phẩm duy nhất, tính đến thời điểm hiện tại có thể hội tụ được đầy đủ mười một họa sĩ tên tuổi nhất của Việt Nam trong nửa đầu thế kỷ XX như Nguyễn Đô Cung, Tô Ngọc Vân, Nguyễn Gia Trí, Trần Văn Cần, Lê Văn Đệ, Tôn Thất Đào, Nguyễn Tường Lân, Lương Xuân Nhị, Lưu Văn Sin, Pham Hậu và Nguyễn Văn Tỵ.\r\n\r\nVới mong muốn là cùng bạn đọc cảm thụ và chiêm ngưỡng lại những giá trị nhân văn, mỹ thuật mà những danh nhân, họa sĩ tài danh đã cống hiến cho dân tộc, MaiHaBooks kết hợp cùng NXB Thế Giới trân trọng tái bản lần đầu Tập văn họa Kỷ niệm Nguyễn Du vào đúng dịp tưởng nhớ 200 năm ngày mất của đại thi hào dân tộc (1820 – 2020).', '/uploads/1742581089582-437697102.jpg', '2025-03-21 18:18:09', '2025-03-21 18:18:09'),
(32, 'Đường Vào Tình Sử (Bản Đặc Biệt)', 'Đinh Hùng', 1, 890000.00, 32, 'Sinh (1920-1967) là một nhà thơ Việt Nam thời tiền chiến. Ngoài việc ký tên thật Đinh Hùng, ông còn dùng bút hiệu Thần Đăng khi làm thơ châm biếm và Hoài Điệp Thứ Lang khi viết tiểu thuyết. Tên tuổi của Đinh Hùng đương thời ông phần nào được kiểm chứng bởi thực tế ông là một trong số ít văn nghệ sĩ có mặt trong cuốn \"Mười khuôn mặt văn nghệ\" (xuất bản lần thứ nhất năm 1970) của Tạ Tỵ, bên cạnh một số tên tuổi lẫy lừng của văn học nghệ thuật Việt Nam trong thế kỷ 20 như Văn Cao, Nguyễn Tuân, Nguyễn Bính, hay Vũ Hoàng Chương.', '/uploads/1742581151606-274670709.jpg', '2025-03-21 18:19:11', '2025-03-21 18:19:11'),
(33, 'Sụp Đổ - Các Xã Hội Đã Thất Bại Hay Thành Công Như Thế Nào?', 'Jared Diamond', 9, 499000.00, 19, 'Sụp Đổ - Các Xã Hội Đã Thất Bại Hay Thành Công Như Thế Nào?\r\n\r\nVới phương pháp đa ngành cùng khối lượng kiến thức khổng lồ, Jared Diamond đã hoàn thành kiệt tác mang tính cách mạng trong nghiên cứu về lịch sử nhân loại: “Sụp đổ - Các xã hội đã thất bại hay thành công như thế nào?”\r\n\r\nNgười đọc sẽ đi từ văn minh Maya, đến với sự bùng nổ và suy tàn của người Viking, xem xét sự hưng thịnh và kết cục bi thảm của người Norse ở Greenland… Những nguyên nhân nào được xem là căn bản nhất cho mọi sự diễn tiến hay suy bại của các xã hội trên toàn thế giới ? Có thể kiếm tìm một lý giải hay một mô hình cho tất cả những thất bại hay thành công của nhân loại hay không ? Chúng ta có thể học gì từ sự thất bại của những nền văn mình từng là vĩ đại nhất ? Nhân loại sẽ cần ghi nhớ những điều được Diamond tổng kết :\r\n\r\n\"Do vậy, chúng ta đang tiến rất nhanh trên con đường không bền vững…, nên bằng cách này hay cách khác, các vấn đề môi trường của thế giới sẽ được các thế hệ trẻ hiện nay giải quyết. Vấn đề ở đây là liệu chúng ta có được giải quyết bằng những cách thích hợp do chính chúng ta chọn lựa hay không, hay bằng những cách tiêu cực mà chúng ta không muốn chọn lựa như chiến tranh, diệt chủng, dịch bệnh và các xã hội sụp đổ. Trong khi tất cả các hiện tượng tàn khốc trên luôn gắn chặt với lịch sử xã hội loài người, nhưng mức độ nghiêm trọng của suy thoái môi trường và áp lực dân số sẽ kéo theo và bất ổn chính trị. \" – Chương 16 : Thế giới như một vùng đất lấn biển\r\n\r\nĐÁNH GIÁ / NHẬN XÉT CỦA CHUYÊN GIA\r\n\r\n\"Cuốn sách này cần phải được đọc nghiêm túc. Đây chắc chắn là cuốn sách quan trọng nhất bạn từng đọc. \" – Tim Falannery\r\n\r\n\"Bài học của Sụp đổ là các xã hội vốn không bị giết chết. Các xã hội thường tự tử : họ tự cắt cổ tay, và trong nhiều thập kỷ sau đó, chỉ biết đứng nhìn mình chảy máu đến chết. \" – Malcolm Gladwell', '/uploads/1742581241190-964888663.jpg', '2025-03-21 18:20:41', '2025-03-21 18:20:41'),
(34, 'Dẫn Nhập Ngắn Về Khoa Học - Trí Tuệ Nhân Tạo (Minh Họa Sinh Động Bằng Tranh)', 'Alpha books', 9, 700000.00, 50, 'Dẫn Nhập Ngắn Về Khoa Học - Trí Tuệ Nhân Tạo (Minh Họa Sinh Động Bằng Tranh)\r\n\r\nTrí tuệ nhân tạo, ngành nghiên cứu cực hứa hẹn trong kỷ nguyên số ngày nay, được giới khoa học coi là khoa học của tương lai vì chúng là nền tảng cho một dạng tồn tại mới: robot và những cỗ máy biết tư duy như con người. Qua nửa thế kỷ nghiên cứu, máy tính đã đánh bại được kỳ thủ cờ vua cự phách nhất của nhân loại, và những robot nhân hình có khả năng tương tác. Nhưng liệu máy móc có thể tư duy thực sự không? Có thật ý thức chỉ là một chương trình máy tính phức tạp? Cuốn ‘Dẫn nhập ngắn về khoa học: Trí tuệ nhân tạo’ sẽ giới thiệu tới độc giả những điều này.\r\n\r\n ', '/uploads/1742581322206-791466413.jpg', '2025-03-21 18:22:02', '2025-03-21 18:22:02'),
(35, 'Dẫn Nhập Ngắn Về Khoa Học - Thời Gian (Minh Họa Sinh Động Bằng Tranh)', 'Alpha books', 9, 60000.00, 65, 'Dẫn Nhập Ngắn Về Khoa Học - Thời Gian (Minh Họa Sinh Động Bằng Tranh)\r\n\r\nKhoa học bắt nguồn từ các triết gia Hy Lạp cổ (khoảng hai ngàn năm trước công nguyên) tới thế kỷ XXI là một khoảng thời gian rất dài. Có nhiều khái niệm khoa học được nhắc tới rất nhiều trong đời thường, nhưng chúng không dễ hiểu và hiển nhiên như mọi người vẫn nghĩ. Và thời gian là một trong số đó. Con người chưa bao giờ ngừng thắc mắc về bản chất của thời gian và những câu hỏi đi kèm với nó. Nếu coi thời gian là chiều thứ tư thì nó có giống với các chiều của không gian? Và nếu nó thực sự ‘trôi’ thì sẽ nhanh tới mức nào? Tương lai có thực sự tồn tại? Du hành thời gian liệu có khả thi? Dường như thời gian chỉ trôi theo một hướng, tại sao lại như vậy? Những câu hỏi trên (và còn nhiều nữa) được trình bày đặc biệt dễ hiểu trong cuốn ‘Dẫn nhập ngắn về khoa học: Thời gian’\r\n\r\n ', '/uploads/1742581379373-589433035.jpg', '2025-03-21 18:22:59', '2025-03-21 18:22:59'),
(36, 'Dẫn Nhập Ngắn Về Khoa Học - Vô Hạn: Minh Họa Sinh Động Bằng Tranh', 'Alpha books', 9, 56000.00, 40, 'Dẫn Nhập Ngắn Về Khoa Học - Vô Hạn (Minh Họa Sinh Động Bằng Tranh)\r\n\r\nVô hạn là khái niệm phản trực giác mãnh liệt và là chủ đề “xoắn não” nhất, truyền cảm hứng cho một số nhà tư tưởng vĩ đại - đồng thời gây kích động cho những người khác. Những người Hy Lạp cổ đặc biệt bối rối trước hàm nghĩa của một con số vô hạn nên đã dìm chết người đàn ông tiết lộ bí mật đó. Và một nhà toán học người Đức đã phát điên trước những sự chỉ trích nhắm vào phát minh số siêu hạn của ông. ‘Dẫn nhập ngắn về khoa học: Vô hạn’ giới thiệu tới độc giả khái niệm vô hạn thông qua một loạt nhân vật nổi tiếng: từ Archimedes và Pythagoras tới al-Khwarizmi, Fibonaci, Galileo Newton, Leibniz, Cantor, Venn, Gödel và Mandelbrot, cho thấy vô hạn thách thức những bộ não xuất sắc nhất về khoa học và toán học như thế nào.\r\n\r\n ', '/uploads/1742581462836-701015465.jpg', '2025-03-21 18:24:22', '2025-03-21 18:24:22'),
(37, 'Toán Học Một Thiên Tiểu Thuyết', 'Mickaël Launay', 9, 100000.00, 50, 'Hầu hết mọi người đều thích toán, tiếc là họ không biết điều này!\r\n\r\nBởi ai mà chẳng thấy hấp dẫn với những mẩu chuyện kỳ thú về toán: như “giáo phái” toán học kỳ lạ của Pythagoras thời cổ đại hay những cuộc thăm dò hệ mặt trời bằng công cụ toán học đầy kịch tính thời cận đại, hoặc gần đây hơn là sự kiện máy tính AlphaGo giành chiến thắng trước kỳ thủ cờ vây số một thế giới Lee Sedol bằng những nước đi “thần thánh” sử dụng lý thuyết xác suất.\r\n\r\nToán học khai sinh vì lý do hữu dụng, hẳn nhiên. Vào thời tiền sử, người ta nghĩ ra những con số để đếm đàn gia súc, dùng hình học để đo ruộng đất, làm đường sá. Loài home sapiens chúng ta không ngừng tò mò muốn khám phá thế giới tự nhiên xung quanh, nên suốt mấy ngàn năm qua toán học đã tiến lên phía trước với những bước khổng lồ và ngày càng trừu tượng.\r\n\r\nMickaël Launaykhông chỉ cho người đọc thấy cái đẹp, chất thơ của toán học mà còn xác quyết một điều khác, rằng mọi người đều có thể yêu thích toán học và đều có thể cảm nhận được vẻ đẹp tự nhiên của nó. Cuốn sách này là một minh chứng cho điều đó.\r\n\r\nMời bạn đón đọc.', '/uploads/1742581676557-833206604.jpg', '2025-03-21 18:27:56', '2025-03-21 18:27:56'),
(38, 'Thí Nghiệm Khoa Học Vui - Nhiệt Và Năng Lượng', ' Anne O\'Daly', 9, 400000.00, 50, 'Bộ sách “Thí nghiệm khoa học vui” với chủ đề đa dạng sẽ đem đến cho các bạn nhỏ nhiều trải nghiệm thú vị. Không chỉ cung cấp kiến thức khoa học bổ ích, bộ sách còn đính kèm nhiều hình minh họa đẹp mắt cùng hướng dẫn chi tiết để các bạn nhỏ có thể dễ dàng thực hiện thí nghiệm yêu thích của mình.\r\n\r\nMời bạn đón đọc!', '/uploads/1742581726885-73735549.jpg', '2025-03-21 18:28:46', '2025-03-21 18:28:46'),
(39, 'Yêu Thầm - Tập 1', 'Cát Xuyên Lưu', 13, 150000.00, 50, 'Yêu Thầm - Tập 1\r\n\r\nThời học sinh bạn đã bao giờ crush ai chưa?\r\n\r\nCậu bạn cùng bàn?\r\n\r\nLớp trưởng học giỏi?\r\n\r\nHay một anh khóa trên điển trai?\r\n\r\n...\r\n\r\nChắc hẳn rất nhiều người trong chúng ta đều từng có một thời thầm thương trộm nhớ ai đó. Giống như cô bạn nhỏ nhắn Bách Linh và cậu hot boy An Dư Triết thầm thích nhau mà không hay vậy.\r\n\r\n“Yêu thầm” là câu chuyện tuổi mới lớn với những ngại ngùng, quan tâm vô tình và ghen tuông nho nhỏ, khiến màu sắc cuộc sống của đôi bạn trẻ trở nên tươi đẹp và muôn màu hơn. Đồng thời bộ truyện cũng giúp người đọc trải nghiệm những cung bậc cảm xúc ngọt ngào, lãng mạn, đôi khi trầm lắng nhưng lại ngây ngô ngốc nghếch của cả hai.', '/uploads/1742581904887-946102406.jpg', '2025-03-21 18:31:44', '2025-03-21 18:31:44'),
(40, '  Okamoto Kido Tuyển Tập - Bầy Mèo Nổi Loạn  Okamoto Kido Tuyển Tập - Bầy Mèo Nổi Loạn', 'Okamoto Kido', 13, 100000.00, 50, 'Okamoto Kido Tuyển Tập - Bầy Mèo Nổi Loạn\r\n\r\nThắt lưng lạc lõng chìm trong nước,\r\n\r\nVong hồn bỏ lại, mộng còn vương.\r\n\r\nKỹ nữ ghen tuông làm mưa gió,\r\n\r\nOan hồn gào thét, oán tình thương.\r\n\r\nRái cá gầm gừ dưới mặt nước,\r\n\r\nHoa bìm bìm nở nỗi sầu vương.\r\n\r\nMèo lạ dõi mắt nhìn chầm chậm,\r\n\r\nLời nguyền khẽ vang, số phận buông.\r\n\r\n-----\r\n\r\nSự kết hợp giữa văn hóa Nhật Bản thời Edo và trinh thám cổ trang! Cùng chào đón sự trở lại của Sherlock Holmes thời Edo!\r\n\r\n“Okamoto Kido Tuyển tập - Bầy mèo nổi loạn” gồm loạt truyện ngắn trinh thám xoay quanh nhân vật thám tử Hanshichi - một thám tử bậc thầy thời Edo. Hanshichi được miêu tả là người có vóc dáng mảnh khảnh, luôn bận bộ kimono sọc, khuôn mặt thon dài với nước da ngăm đen, cùng với đó là đôi mắt toát lên vẻ nghệ sĩ. Anh có thể dễ dàng xâu chuỗi các manh mối khác nhau và phát hiện những điểm tương đồng để tìm ra sự thật.\r\n\r\nChuyện gì đã xảy ra ở Edo? Hãy cùng đắm mình trong những vụ án bí ẩn giữa lòng Edo nhuốm màu sắc u ám, quỷ dị. Các truyền thuyết dân gian Nhật Bản, kiến thức kịch nghệ và đời sống tinh thần của cư dân thời đó cũng được Okamoto Kido đan cài khéo léo qua từng câu chuyện.\r\n\r\nTuyển tập gồm 07 truyện ngắn:\r\n\r\n1. Ao thắt lưng cướp hồn\r\n\r\n2. Tuyết xuân tan\r\n\r\n3. Hiroshige và rái cá\r\n\r\n4. Dinh thự hoa bìm bìm ma ám\r\n\r\n5. Bầy mèo nổi loạn\r\n\r\n6. Con gái thần Benten\r\n\r\n7. Hầu gái nhà lãnh chúa', '/uploads/1742581965933-178503013.jpg', '2025-03-21 18:32:45', '2025-03-21 18:32:45'),
(41, 'Ma Vương Tôi Đây Nên Yêu Cô Dâu Elf Của Mình Như Thế Nào? - Tập 1', 'Fuminori Teshima, COMTA', 10, 150000.00, 50, 'Khoảng một tháng trước, trong cuộc chạm trán với Ma vương Bifrons, Nephi đã biết mình thuộc chủng tộc được gọi là High Elf, và ngôn ngữ của thần linh - thứ mà chỉ mình cô hiểu được là ngôn ngữ của tộc này.\r\n\r\nVì vậy, nhóm Zagan quyết định đi đến nơi Nephi lớn lên để tìm hiểu về High Elf. Ở đó, họ bị mắc kẹt trong kết giới bẻ cong thời gian. Không những thế... Nephi - cô dâu của Zagan còn bị biến thành trẻ con?!\r\n\r\nTuy một Nephi biết làm nũng cũng rất đỗi đáng yêu, nhưng không thể để cô mang hình hài nhỏ bé như thế mãi được.\r\n\r\nLiệu nhóm Zagan có thể tìm ra kẻ đã khiến Nephi mắc phải lời nguyền ấy hay không?\r\n\r\n', '/uploads/1742582051511-928050661.jpg', '2025-03-21 18:34:11', '2025-03-21 18:34:11'),
(42, 'Dậy Thì Ơi Chào Mi !', 'LoRi A. Reichel', 11, 150000.00, 50, 'Mục tiêu của cuốn sách này đơn giản là để giúp cho các bậc cha mẹ sẵn sàng trò chuyện với con về tuổi dậy thì. Sách bao gồm 500 câu hỏi về tuổi dậy thì mà bất cứ đứa trẻ nào cũng thắc mắc muốn biết, xoay quanh tuổi dậy thì của cả con gái và con trai, những điều cần biết về việc mang thai và em bé, và một số giải đáp cho các vấn đề liên quan khác.\r\n\r\nCùng với đó, sách cũng bổ sung thêm một chuyên mục gồm những câu hỏi mà nhiều bậc phụ huynh có con ở độ tuổi này gửi cho tác giả, nhằm tìm sự giúp đỡ cũng như những gợi ý để bắt đầu cuộc trò chuyện thân mật với trẻ. Bằng cách đọc những câu hỏi và câu trả lời có sẵn, các bậc cha mẹ sẽ hiểu, và biết cách trò chuyện với trẻ về chủ đề nhạy cảm này sao cho phù hợp và hiệu quả nhất.\r\n\r\n', '/uploads/1742582159492-203752035.jpg', '2025-03-21 18:35:59', '2025-03-21 18:35:59'),
(43, 'Mãi Mãi Là Bí Ẩn - Những Hiện Tượng Siêu Nhiên Và Kỳ Bí Trên Khắp Thế Giới - Bí Ẩn Trong Thiên Nhiên', 'Nhiều Tác Giả', 9, 170000.00, 50, 'Mãi Mãi Là Bí Ẩn - Những Hiện Tượng Siêu Nhiên Và Kỳ Bí Trên Khắp Thế Giới - Bí Ẩn Trong Thiên Nhiên\r\n\r\nKhám phá những điều kỳ diệu của thiên nhiên qua cuốn sách \"Mãi Mãi Là Bí Ẩn - Bí Ẩn Trong Thiên Nhiên\". Tác phẩm này dẫn dắt bạn vào hành trình tìm hiểu những hiện tượng tự nhiên bí ẩn, từ sự hình thành của các loài động thực vật đến các hiện tượng thiên nhiên kỳ diệu mà khoa học vẫn chưa giải mã hoàn toàn.\r\n\r\nTại sao bạn nên đọc cuốn sách này?\r\n\r\nKhám Phá Khoa Học: Cung cấp cái nhìn sâu sắc về những hiện tượng thiên nhiên lạ kỳ, như hiện tượng ánh sáng cực quang hay sự di cư của các loài chim.\r\n\r\nBí Ẩn Sinh Thái: Tìm hiểu về sự đa dạng sinh học và vai trò của mỗi loài trong hệ sinh thái.\r\n\r\nTư Duy Khoa Học: Khuyến khích bạn phát triển tư duy phản biện và khám phá những câu hỏi lớn về thế giới tự nhiên.\r\n\r\nĐối Tượng Độc Giả\r\n\r\nCuốn sách này dành cho những ai yêu thích thiên nhiên, khoa học và muốn tìm hiểu sâu hơn về những điều kỳ diệu xung quanh. Nếu bạn là người đam mê khám phá những bí ẩn của thế giới tự nhiên, đây chính là cuốn sách không thể bỏ lỡ.', '/uploads/1742582217430-848499575.jpg', '2025-03-21 18:36:57', '2025-03-21 18:36:57'),
(44, 'Mãi Mãi Là Bí Ẩn - Những Hiện Tượng Siêu Nhiên Và Kỳ Bí Trên Khắp Thế Giới - Bí Ẩn Về Động Thực Vật', 'Nhiều Tác Giả', 9, 100000.00, 100, 'Mãi Mãi Là Bí Ẩn - Những Hiện Tượng Siêu Nhiên Và Kỳ Bí Trên Khắp Thế Giới - Bí Ẩn Về Động Thực Vật\r\n\r\nKhám phá những điều kỳ diệu và bí ẩn về động thực vật qua cuốn sách \"Mãi Mãi Là Bí Ẩn - Bí Ẩn Về Động Thực Vật\". Tác phẩm này đưa bạn vào một hành trình thú vị, nơi những hiện tượng tự nhiên và sự đa dạng sinh học được tiết lộ một cách sâu sắc.\r\n\r\nTại sao bạn nên đọc cuốn sách này?\r\n\r\nKhám Phá Sự Đa Dạng: Tìm hiểu về các loài động thực vật độc đáo và những bí ẩn xung quanh sự sống của chúng.\r\n\r\nHiện Tượng Tự Nhiên: Khám phá những hiện tượng kỳ thú như sự di cư của động vật, quá trình sinh sản và các chiến lược sinh tồn.\r\n\r\nTư Duy Khoa Học: Khuyến khích bạn phát triển tư duy phản biện và tìm hiểu về mối liên hệ giữa các loài trong hệ sinh thái.\r\n\r\nĐối Tượng Độc Giả\r\n\r\nCuốn sách này phù hợp cho những ai đam mê thiên nhiên, sinh học và muốn tìm hiểu sâu hơn về động thực vật. Nếu bạn yêu thích những câu chuyện kỳ thú về thế giới tự nhiên, đây chính là cuốn sách không thể bỏ qua.\r\n\r\nHãy cùng nhau khám phá những bí ẩn mà \"Mãi Mãi Là Bí Ẩn - Bí Ẩn Về Động Thực Vật\" mang lại!', '/uploads/1742582273223-160386649.jpg', '2025-03-21 18:37:53', '2025-03-21 18:37:53'),
(45, 'Bộ Sách Xây Dựng Lối Sống Tích Cực Dành Cho Thanh Thiếu Niên', 'Joli Hannah', 12, 109000.00, 100, 'Bộ sách Xây dựng lối sống tích cực dành cho thanh thiếu niên là tập hợp 4 câu chuyện mô tả sự kết nối quan trọng giữa con người với thiên nhiên, dành cho đối tượng thanh thiếu niên. Mỗi câu chuyện trong mỗi cuốn sách viết về một chủ đề ý nghĩa khác nhau. Chúng vừa vô cùng thiết thực, quan trọng; vừa mang lại năng lượng tích cực giúp mỗi bạn đọc có thể sống lạc quan, yêu đời và thương mến mọi người hơn.\r\n\r\nMặc dù đây đều là những câu chuyện hư cấu, nhưng thông qua đó, mỗi bạn nhỏ sẽ tìm được những thông tin hữu ích cùng vô vàn bài học giá trị.\r\n\r\nBộ sách gồm 4 cuốn:\r\n\r\n      1. Cuộc sống mến thương – Vì sao chúng ta cần trân trọng từng khoảnh khắc?\r\n\r\nCác sự kiện xảy ra hằng ngày, chẳng hạn như được sinh ra, đổ bệnh và qua đời, là một trong những phần thiết yếu của cuộc sống. Trong cuốn sách Cuộc sống mến thương, nhờ câu chuyện của Amelia và những sự kiện đặc biệt đã xảy ra, các bạn nhỏ sẽ học được tầm quan trọng của việc lắng nghe những cảm xúc nội tâm như buồn rầu, giận dỗi và hạnh phúc.\r\n\r\nBằng cách nhận biết khi những cảm xúc đó xuất hiện, các bạn nhỏ sẽ khám phá ra cách hồi đáp cảm xúc theo hướng tích cực nhất. Một thái độ tích cực với cảm xúc có thể giúp các em cảm nhận được niềm vui và tận hưởng trọn vẹn vẻ đẹp mà cuộc sống mang lại.\r\n\r\n     2. Sống khỏe – Vì sao chúng ta cần chăm sóc bản thân?\r\n\r\nĐể khỏe mạnh, chúng ta cần tìm đến sự cân bằng giữa tinh thần và thể chất. Vì vậy, chúng ta cần phải thực hành. Trong Sống khỏe, bạn nhỏ sẽ có thêm cơ hội để tìm hiểu về những cách giúp mình chủ động xây dựng lối sống lành mạnh, hạnh phúc. Thông qua câu chuyện của Viktor, một vận động viên - ngôi sao quần vợt đang đấu tranh với bản thân để duy trì sức khỏe ổn định về tinh thần và thể chất, thông điệp sống khỏe được tác giả đưa ra trong cuốn sách khá gần gũi và dễ hiểu.\r\n\r\nNgoài ra, những chương sách thảo luận về việc kết nhóm trên mạng xã hội, tôn trọng sự khác biệt về ngoại hình…, sẽ hướng dẫn bạn cách gia tăng sức mạnh nội tại và đưa ra được những quyết định thông minh, giúp nâng cao chất lượng cuộc sống.\r\n\r\n3. Sống xanh – Tại sao chúng ta cần sống xanh?\r\n\r\nSống xanh kể lại câu chuyện về hành trình của Greta và Adam. Hai bạn nhỏ đã dẫn dắt và truyền cảm hứng cho những người bạn cùng lớp thực hiện sứ mệnh giải cứu Trái Đất. Bằng nhiệt huyết và sự sáng tạo, Greta, Adam và những người bạn cùng lớp sẽ chứng minh cho bạn thấy dù ở lứa tuổi nào cũng có thể tạo nên sức mạnh, luôn có quyền theo đuổi ước mơ và làm những việc ý nghĩa.\r\n\r\nThông qua việc tổ chức tuyên truyền trong cộng đồng, tham gia các hoạt động tái chế, bảo tồn đại dương và xây dựng lối sống tích cực, bền vững với thiên nhiên…, các bạn nhỏ sẽ góp phần tạo nên sự thay đổi to lớn đối với môi trường Trái Đất.\r\n\r\n    4. Thiên nhiên – Tại sao chúng ta cần thiên nhiên xanh tươi?\r\n\r\nVới các thông tin hữu ích và hình ảnh minh họa sống động, Thiên nhiên đưa độc giả vào một hành trình sinh thái tươi đẹp và đầy cảm hứng. Từ những khu rừng xanh tươi đến những đại dương xanh thăm thẳm, các em sẽ tìm hiểu về các chủ đề quan trọng như đa dạng sinh học, nạn phá rừng và dấu chân sinh thái của con người.\r\n\r\nNgoài đặt ra những câu hỏi và yêu cầu độc giả tự tìm kiếm câu trả lời, cuốn sách độc đáo và hấp dẫn này còn truyền cảm hứng để các em trở thành những người tham gia tích cực vào phong trào bảo vệ Mẹ Trái đất.\r\n\r\nThông tin tác giả:\r\n\r\nJoli Hannah sinh ra và lớn lên tại một thành phố công nghiệp ở Trung Âu. Cô yêu thích sách từ nhỏ và sở hữu năng lực đọc từ sớm. Ngay từ khi còn nhỏ, cô đã ấp ủ giấc mở trở thành một tác giả sách thiếu nhi. Mong ước này đã trở thành hiện thực khi cô bắt đầu làm việc trong ngành xuất bản vào năm 2000, sau đó không ngừng hợp tác và phát triển nhiều đầu sách giá trị với các nhà xuất bản quốc tế. Vào giai đoạn đầu sự nghiệp sáng tạo của mình, Joli đã làm việc với các tác giả và họa sĩ minh họa từ khắp nơi trên thế giới. Theo thời gian, cô bắt đầu tự viết, tạo ra nhiều ấn phẩm và sách cho trẻ em.', '/uploads/1742582338461-865200541.jpg', '2025-03-21 18:38:58', '2025-03-21 18:38:58');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `book_images`
--

CREATE TABLE `book_images` (
  `id` int(11) NOT NULL,
  `book_id` int(11) NOT NULL,
  `image_url` varchar(255) NOT NULL,
  `is_primary` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `book_images`
--

INSERT INTO `book_images` (`id`, `book_id`, `image_url`, `is_primary`, `created_at`, `updated_at`) VALUES
(18, 20, '/uploads/1742579941964-220945258.jpg', 0, '2025-03-21 17:59:01', '2025-03-21 17:59:01'),
(19, 20, '/uploads/1742579941972-875046062.jpg', 0, '2025-03-21 17:59:01', '2025-03-21 17:59:01'),
(20, 19, '/uploads/1742580488713-995059010.jpg', 0, '2025-03-21 18:08:08', '2025-03-21 18:08:08'),
(21, 19, '/uploads/1742580488713-794730046.jpg', 0, '2025-03-21 18:08:08', '2025-03-21 18:08:08'),
(22, 19, '/uploads/1742580488713-212404014.jpg', 0, '2025-03-21 18:08:08', '2025-03-21 18:08:08'),
(23, 26, '/uploads/1742580798635-658708599.jpg', 0, '2025-03-21 18:13:18', '2025-03-21 18:13:18'),
(24, 26, '/uploads/1742580798637-58742057.jpg', 0, '2025-03-21 18:13:18', '2025-03-21 18:13:18'),
(25, 26, '/uploads/1742580798645-947745363.jpg', 0, '2025-03-21 18:13:18', '2025-03-21 18:13:18'),
(26, 42, '/uploads/1742582159493-763430131.jpg', 0, '2025-03-21 18:35:59', '2025-03-21 18:35:59'),
(27, 42, '/uploads/1742582159494-757521297.jpg', 0, '2025-03-21 18:35:59', '2025-03-21 18:35:59'),
(28, 42, '/uploads/1742582159495-285416638.jpg', 0, '2025-03-21 18:35:59', '2025-03-21 18:35:59'),
(29, 45, '/uploads/1742582338461-279616559.jpg', 0, '2025-03-21 18:38:58', '2025-03-21 18:38:58');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `cartitems`
--

CREATE TABLE `cartitems` (
  `id` int(11) NOT NULL,
  `cart_id` int(11) NOT NULL,
  `book_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `cartitems`
--

INSERT INTO `cartitems` (`id`, `cart_id`, `book_id`, `quantity`, `created_at`, `updated_at`) VALUES
(21, 8, 19, 1, '2025-03-22 07:51:16', '2025-03-22 07:51:16'),
(22, 8, 22, 1, '2025-03-22 07:51:21', '2025-03-22 07:51:21'),
(23, 8, 20, 1, '2025-03-22 07:51:28', '2025-03-22 07:51:28');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `carts`
--

CREATE TABLE `carts` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `carts`
--

INSERT INTO `carts` (`id`, `user_id`, `created_at`, `updated_at`) VALUES
(5, 4, '2025-03-11 15:22:31', '2025-03-11 15:22:31'),
(7, 8, '2025-03-20 15:52:23', '2025-03-20 15:52:23'),
(8, 9, '2025-03-22 07:51:16', '2025-03-22 07:51:16');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` varchar(2550) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `categories`
--

INSERT INTO `categories` (`id`, `name`, `description`, `created_at`, `updated_at`) VALUES
(1, 'Sách văn học', '212223', '2025-03-05 08:08:16', '2025-03-26 04:53:48'),
(9, 'Khoa học', ' Là những tác phẩm viết về các lĩnh vực khoa học khác nhau, nhằm giải thích, khám phá và trình bày các hiện tượng tự nhiên, nguyên lý vật lý và nhiều lĩnh vực khoa học khác.', '2025-03-15 17:18:07', '2025-03-15 17:18:23'),
(10, 'Truyện tranh', 'một thể loại sách hoặc tác phẩm nghệ thuật kết hợp giữa hình ảnh và văn bản để kể một câu chuyện hoặc truyền đạt thông tin. Thông qua việc sử dụng các hình vẽ minh họa kết hợp với lời thoại hoặc mô tả, truyện tranh giúp người đọc dễ dàng tiếp cận và hiểu rõ nội dung hơn.', '2025-03-15 17:30:51', '2025-03-15 17:30:51'),
(11, 'Sách tâm lí học', 'Là những tác phẩm nghiên cứu và giải thích về các khía cạnh khác nhau của hành vi, cảm xúc, tư duy và các quá trình nhận thức của con người. Chúng giúp người đọc hiểu rõ hơn về cách thức hoạt động của tâm trí, cũng như những yếu tố ảnh hưởng đến hành vi và sự phát triển cá nhân.', '2025-03-15 17:31:53', '2025-03-15 17:31:53'),
(12, 'Sách thiếu nhi', 'Là những tác phẩm viết dành riêng cho trẻ em, nhằm mục đích giải trí, giáo dục và phát triển các kỹ năng tư duy, cảm xúc, và xã hội. Các sách thiếu nhi thường có nội dung đơn giản, hình ảnh minh họa sinh động và dễ hiểu để phù hợp với lứa tuổi của trẻ.', '2025-03-15 17:32:40', '2025-03-15 17:32:40'),
(13, 'Tiêu thuyết', 'Là những tác phẩm viết dành riêng cho trẻ em, nhằm mục và dễ hiểu để phù hợp với lứa tuổi của trẻ.', '2025-03-21 18:03:42', '2025-03-21 18:03:42'),
(16, '11', '112', '2025-03-22 16:50:06', '2025-03-22 16:50:06');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `chatbot_messages`
--

CREATE TABLE `chatbot_messages` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `message` text NOT NULL,
  `response` text NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `customers`
--

CREATE TABLE `customers` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `customers`
--

INSERT INTO `customers` (`id`, `user_id`, `phone`, `created_at`, `updated_at`) VALUES
(1, 4, '0987654321', '2025-03-11 15:22:19', '2025-03-12 08:26:06'),
(2, 6, '1231231232', '2025-03-15 11:02:39', '2025-03-22 17:03:40'),
(3, 7, NULL, '2025-03-15 12:22:11', '2025-03-15 12:22:11'),
(4, 8, NULL, '2025-03-15 13:36:57', '2025-03-15 13:36:57'),
(5, 12, '123', '2025-03-22 13:58:28', '2025-03-22 13:58:28'),
(6, 17, '2233', '2025-03-22 15:44:33', '2025-03-22 15:44:33'),
(9, 34, '1231231231', '2025-03-26 04:38:22', '2025-03-26 04:38:22'),
(11, 37, '123123', '2025-03-26 04:42:44', '2025-03-26 04:42:44'),
(12, 38, '12312322222', '2025-03-26 04:44:03', '2025-03-26 04:44:03'),
(13, 39, '123123222222', '2025-03-26 04:44:23', '2025-03-26 04:44:23'),
(14, 40, '12322222', '2025-03-26 04:47:37', '2025-03-26 04:47:37'),
(15, 41, '233232323232', '2025-03-26 04:50:10', '2025-03-26 04:50:10'),
(16, 42, '2332323232322', '2025-03-26 04:50:57', '2025-03-26 04:50:57'),
(17, 43, '222222222222222', '2025-03-26 04:51:13', '2025-03-26 04:51:13');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `customer_id` int(11) DEFAULT NULL,
  `total_price` decimal(10,2) NOT NULL,
  `status` enum('Pending','Completed','Cancelled','Pending_payment') NOT NULL DEFAULT 'Pending',
  `address` varchar(255) NOT NULL,
  `phone_number` varchar(255) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `payment_method` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `orders`
--

INSERT INTO `orders` (`id`, `customer_id`, `total_price`, `status`, `address`, `phone_number`, `created_at`, `updated_at`, `payment_method`) VALUES
(85, 4, 398000.00, 'Pending_payment', '2', '2', '2025-03-21 15:00:01', '2025-03-21 15:00:01', 'MoMo'),
(86, 4, 597000.00, 'Pending_payment', 'r', 'r', '2025-03-21 15:01:21', '2025-03-21 15:01:21', 'MoMo'),
(87, 4, 209000.00, 'Completed', 'Hà Nội', '0868741487', '2025-03-22 07:55:29', '2025-03-22 08:04:00', 'Cash on Delivery'),
(88, 4, 150000.00, 'Pending_payment', '12312312', '123123213', '2025-03-23 13:24:01', '2025-03-23 13:24:01', 'MoMo');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `order_details`
--

CREATE TABLE `order_details` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `book_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `order_details`
--

INSERT INTO `order_details` (`id`, `order_id`, `book_id`, `quantity`, `price`, `created_at`, `updated_at`) VALUES
(103, 87, 20, 1, 107000.00, '2025-03-22 07:55:29', '2025-03-22 07:55:29'),
(104, 87, 27, 1, 51000.00, '2025-03-22 07:55:29', '2025-03-22 07:55:29'),
(105, 87, 28, 1, 51000.00, '2025-03-22 07:55:29', '2025-03-22 07:55:29'),
(106, 88, 21, 1, 150000.00, '2025-03-23 13:24:01', '2025-03-23 13:24:01');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `payments`
--

CREATE TABLE `payments` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `payment_method` enum('Credit Card','PayPal','Bank Transfer','Cash on Delivery') NOT NULL,
  `status` enum('Pending','Paid','Failed') NOT NULL DEFAULT 'Pending',
  `transaction_id` varchar(255) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `promotions`
--

CREATE TABLE `promotions` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `start_date` datetime NOT NULL,
  `end_date` datetime NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `promotions`
--

INSERT INTO `promotions` (`id`, `name`, `description`, `start_date`, `end_date`, `created_at`, `updated_at`) VALUES
(6, 'Giảm giá tháng 3', 'Khuyến mãi giảm giá sách tháng 3', '2025-03-15 00:00:00', '2025-03-31 00:00:00', '2025-03-15 09:35:42', '2025-03-15 09:35:42'),
(20, 'Khuyến mãi hè', 'Giảm giá 20% cho sách mùa hè', '2025-06-01 00:00:00', '2025-06-15 00:00:00', '2025-03-22 17:36:46', '2025-03-22 17:36:46'),
(21, 'Khuyến mãi hè', 'Giảm giá 20% cho sách mùa hè', '2025-06-01 00:00:00', '2025-06-15 00:00:00', '2025-03-22 17:37:14', '2025-03-22 17:37:14'),
(22, 'Tháng 3 KM', '123', '2025-03-22 00:00:00', '2025-03-27 00:00:00', '2025-03-22 17:55:51', '2025-03-22 17:55:51'),
(23, '11', '11', '2025-03-20 00:00:00', '2025-04-03 00:00:00', '2025-03-22 18:12:58', '2025-03-22 18:12:58'),
(24, ' Khuyến mãi hè', ' Giảm giá 20% cho sách mùa hè', '2025-05-31 17:00:00', '2025-06-15 17:00:00', '2025-03-22 18:27:13', '2025-03-22 18:27:13'),
(25, ' Khuyến mãi hè', ' Giảm giá 20% cho sách mùa hè', '2025-05-31 17:00:00', '2025-06-15 17:00:00', '2025-03-22 18:33:00', '2025-03-22 18:33:00');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `promotion_details`
--

CREATE TABLE `promotion_details` (
  `id` int(11) NOT NULL,
  `promotion_id` int(11) NOT NULL,
  `book_id` int(11) NOT NULL,
  `discount` float NOT NULL,
  `min_quantity` int(11) NOT NULL DEFAULT 1,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `promotion_details`
--

INSERT INTO `promotion_details` (`id`, `promotion_id`, `book_id`, `discount`, `min_quantity`, `created_at`, `updated_at`) VALUES
(25, 21, 19, 10, 2, '2025-03-22 17:37:14', '2025-03-22 17:37:14'),
(26, 21, 20, 15, 3, '2025-03-22 17:37:14', '2025-03-22 17:37:14');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `promotion_images`
--

CREATE TABLE `promotion_images` (
  `id` int(11) NOT NULL,
  `promotion_id` int(11) NOT NULL,
  `image_url` varchar(255) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `promotion_images`
--

INSERT INTO `promotion_images` (`id`, `promotion_id`, `image_url`, `created_at`, `updated_at`) VALUES
(12, 24, '/uploads/1742668033560-661149093.jpeg', '2025-03-22 18:27:13', '2025-03-22 18:27:13');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `reviews`
--

CREATE TABLE `reviews` (
  `id` int(11) NOT NULL,
  `book_id` int(11) DEFAULT NULL,
  `user_id` int(11) DEFAULT NULL,
  `rating` int(11) DEFAULT NULL,
  `comment` text DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `order_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `sequelizemeta`
--

CREATE TABLE `sequelizemeta` (
  `name` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `sequelizemeta`
--

INSERT INTO `sequelizemeta` (`name`) VALUES
('20250224100612-create-users-table.js'),
('20250224100613-create-categories-table.js'),
('20250224100615-create-books-table.js'),
('20250224100616-create-promotions-table.js'),
('20250224100617-create-promotion-images-table.js'),
('20250224100618-create-customers-table.js'),
('20250224100619-create-orders-table.js'),
('20250224100620-create-order-details-table.js'),
('20250224100622-create-payments-table.js'),
('20250224100623-create-chatbot-messages-table.js'),
('20250224101212-create-vouchers-table.js'),
('20250224101227-create-user-vouchers-table.js'),
('20250224135941-create-promotion-detail-table.js'),
('20250227055306-create-book-images-table.js'),
('20250227060629-add-description-to-categories.js'),
('20250311071124-create-cart.js'),
('20250311071444-create-cart-items.js'),
('20250312083253-add-address-phone-to-orders.js'),
('20250315071449-add_payment_method_to_orders.js'),
('20250315073500-update-promotion-details.js'),
('20250315074025-update-promotion-description.js'),
('20250315114408-add-max-discount-to-promotions.js'),
('20250315115709-create-review.js'),
('20250320142805-add-order-id-to-reviews.js');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('admin','customer','staff') NOT NULL DEFAULT 'customer',
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password_hash`, `role`, `created_at`, `updated_at`) VALUES
(4, 'Nguyen Van A', '12@222mail.com', '$2b$10$AuXeVP0NtzJ7XJiZCnujeu7K.VzY9/EzNha/i4ec1g2JH9cbiyx5q', 'admin', '2025-03-11 15:22:19', '2025-03-22 16:37:35'),
(6, 'Nguyen Van A', 'nguyenvana@exam2ple.com', '$2b$10$Zgiu.LHTaVzpIQs2YWkUHeaWVPdzBc92Qy9OLOwnEGd1.MUinnbuK', 'customer', '2025-03-15 11:02:39', '2025-03-22 17:03:02'),
(7, 'Nguyen Van A', 'nguyenvanan@example.com', '$2b$10$l70RvR/ZITGlpqV.AGgO9.tYPAnBv8U6XfVHEMeJlzHjW.rqW/1nu', 'customer', '2025-03-15 12:22:11', '2025-03-15 12:22:11'),
(8, 'Nguyen Van A', '123@gmail.com', '$2b$10$UlTwTZxGGYW959bIfe1nKO1TH6IdQLHDyFmNXcMQD2eDWTbJjP..6', 'customer', '2025-03-15 13:36:57', '2025-03-15 13:36:57'),
(9, 'Nguyen Van A', '12@gmail.com', '$2b$10$XeDWF4gRluy0KLygqb7ZsegBFrKX7/qn4nU3Zn1uh/LUrJJMa8iY2', 'admin', '2025-03-15 13:44:10', '2025-03-15 13:44:10'),
(11, 'Lê Huy Hoàng', 'Lehoang962003@gmail.com', '$2b$10$WxUiqSOWPSaVUVTt5WhHo..ybhubeGzj5460oj/GAz9EN3rQ1cgd.', 'admin', '2025-03-22 13:57:05', '2025-03-22 20:57:25'),
(12, '123123', '123123@gmail.com', '$2b$10$.COOz8n/9DO1Jo5.w/gaAek5IyiwAA9F9Nl93GwaxvX7KpCoUZW4G', 'customer', '2025-03-22 13:58:28', '2025-03-22 13:58:28'),
(16, '123', '222@gmail.com', '$2b$10$UjcnkFjYBiZ8tYTRxbqIIuqUK5eFjw/vjyhXzsNAY64AwS40FY3Hi', 'admin', '2025-03-22 14:00:59', '2025-03-22 14:00:59'),
(17, '12222', '22323', '$2b$10$QKqxpbq79cdS5DwD15r3GemG13LtKCWszi3eND.U.VVB/ktVsm21G', 'customer', '2025-03-22 15:44:33', '2025-03-22 15:44:33'),
(20, 'Nguyen Van A', '12@22mail.com', '$2b$10$fqETkV8QhDaunVkGeoRmFegSbJacpm4GWBtSjloWWVf3iJ59vdSVW', 'admin', '2025-03-22 16:35:41', '2025-03-22 16:35:41'),
(24, 'Nguyen Van A', '1222@222mail.com', '$2b$10$B4IJULiT75OgfdtRaqNlneroWnEHCJLp1RVZ7f/WKqqJe05WgRdRe', 'admin', '2025-03-22 16:45:07', '2025-03-22 16:45:07'),
(26, '222', '123111123@gmail.com', '$2b$10$kJ42trbkYcu28WQsQmhLh.3vdMWFezB22l1f0qa.7yMZk8O62T0ua', 'customer', '2025-03-22 16:45:51', '2025-03-22 16:58:27'),
(27, '123', '12323@gmail.com', '$2b$10$NfLQbKJojx1o3DkuSONR3u7gTw66qKUKWx1nd2M6E0sdzRX2kaFnW', 'admin', '2025-03-22 16:54:33', '2025-03-22 16:54:33'),
(28, 'Hoàng', 'admin111@exa2mple.com', '$2b$10$7CzJUHr6eyUkF7TdBduQkuguQk6hhHu9FBDWK07D9Y4pOgdyxaP7C', 'admin', '2025-03-22 16:55:13', '2025-03-22 16:55:13'),
(34, 'Hoàng', '123333@gmail.com', '$2b$10$FLmAjLnif0TKkF2JqsYkNOvwB9OPxZV4K./a92w9F8N12/K73iXq6', 'customer', '2025-03-26 04:38:22', '2025-03-26 04:38:22'),
(36, 'Hoàng', '123333@gm3ail.com', '$2b$10$9A7UiBiTogJcBBVz.mePg.3K0K5QQ6UdKkMBRarrQOevLEANdsQxW', 'customer', '2025-03-26 04:39:32', '2025-03-26 04:39:32'),
(37, '123111', '123123123@gmail.com', '$2b$10$aerLpe2MBHrULNt/xeMqVumnwbYGhBHfsfPF2y9ujMk9twI/IgDji', 'customer', '2025-03-26 04:42:44', '2025-03-26 04:42:44'),
(38, '123111', '1231223123@gmail.com', '$2b$10$slBI/ELYjGYnCnMduC4jAeacbMSHo9N/TGl2xjM3iN9XxnafMnQXi', 'customer', '2025-03-26 04:44:03', '2025-03-26 04:44:03'),
(39, '123111', '12312223123@gmail.com', '$2b$10$wV6ntTmxprIEFIrj8RX.GOcGZWlNRRcNfIkYWXdaUk05pqb9TMKqu', 'customer', '2025-03-26 04:44:23', '2025-03-26 04:44:23'),
(40, '123123', '22222@gmail.com', '$2b$10$Vu5FD3YCd.IxEYIVUa49Ve1GIJv67975ALxPz4BCOiY1Xb6nbTwne', 'customer', '2025-03-26 04:47:37', '2025-03-26 04:47:37'),
(41, 'Hoàng', '22222222@gmail.com', '$2b$10$YkOu4D6BOj71j1mbSlXnP.Ma5TyA/F7H7Fv0CBGvyvkTn07iiZ9Ai', 'customer', '2025-03-26 04:50:10', '2025-03-26 04:50:10'),
(42, 'Hoàng', '222222222@gmail.com', '$2b$10$9CIf77U6fV.4kcR/QFUIxuYy6K9fRLQmIyBsx2RAKIKuxwlEdH83K', 'customer', '2025-03-26 04:50:56', '2025-03-26 04:50:56'),
(43, '12322', '2sd!@gmail.com', '$2b$10$iLnWtJeOBy/IssFK.PeSVugJR9rq6bI.vGB9Up6eAi6OmUlMseb4.', 'customer', '2025-03-26 04:51:13', '2025-03-26 04:51:13');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `user_vouchers`
--

CREATE TABLE `user_vouchers` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `voucher_id` int(11) NOT NULL,
  `used` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `vouchers`
--

CREATE TABLE `vouchers` (
  `id` int(11) NOT NULL,
  `code` varchar(50) NOT NULL,
  `discount` decimal(5,2) NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `min_order_value` decimal(10,2) NOT NULL DEFAULT 0.00,
  `max_discount` float NOT NULL DEFAULT 0,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `vouchers`
--

INSERT INTO `vouchers` (`id`, `code`, `discount`, `start_date`, `end_date`, `min_order_value`, `max_discount`, `created_at`, `updated_at`) VALUES
(1, 'SUMMER2025', 20.00, '2025-06-01', '2025-06-30', 100.00, 50, '2025-03-15 11:55:49', '2025-03-15 11:55:49');

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `books`
--
ALTER TABLE `books`
  ADD PRIMARY KEY (`id`),
  ADD KEY `category_id` (`category_id`);

--
-- Chỉ mục cho bảng `book_images`
--
ALTER TABLE `book_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `book_id` (`book_id`);

--
-- Chỉ mục cho bảng `cartitems`
--
ALTER TABLE `cartitems`
  ADD PRIMARY KEY (`id`),
  ADD KEY `cart_id` (`cart_id`),
  ADD KEY `book_id` (`book_id`);

--
-- Chỉ mục cho bảng `carts`
--
ALTER TABLE `carts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Chỉ mục cho bảng `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`),
  ADD UNIQUE KEY `desciption` (`description`) USING HASH;

--
-- Chỉ mục cho bảng `chatbot_messages`
--
ALTER TABLE `chatbot_messages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Chỉ mục cho bảng `customers`
--
ALTER TABLE `customers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `phone` (`phone`),
  ADD UNIQUE KEY `user_id` (`user_id`);

--
-- Chỉ mục cho bảng `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `customer_id` (`customer_id`);

--
-- Chỉ mục cho bảng `order_details`
--
ALTER TABLE `order_details`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `book_id` (`book_id`);

--
-- Chỉ mục cho bảng `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `transaction_id` (`transaction_id`),
  ADD KEY `order_id` (`order_id`);

--
-- Chỉ mục cho bảng `promotions`
--
ALTER TABLE `promotions`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `promotion_details`
--
ALTER TABLE `promotion_details`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_promotion_book` (`promotion_id`,`book_id`),
  ADD KEY `book_id` (`book_id`);

--
-- Chỉ mục cho bảng `promotion_images`
--
ALTER TABLE `promotion_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `promotion_id` (`promotion_id`);

--
-- Chỉ mục cho bảng `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`);

--
-- Chỉ mục cho bảng `sequelizemeta`
--
ALTER TABLE `sequelizemeta`
  ADD PRIMARY KEY (`name`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Chỉ mục cho bảng `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Chỉ mục cho bảng `user_vouchers`
--
ALTER TABLE `user_vouchers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_user_voucher` (`user_id`,`voucher_id`),
  ADD KEY `voucher_id` (`voucher_id`);

--
-- Chỉ mục cho bảng `vouchers`
--
ALTER TABLE `vouchers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `code` (`code`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `books`
--
ALTER TABLE `books`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=46;

--
-- AUTO_INCREMENT cho bảng `book_images`
--
ALTER TABLE `book_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT cho bảng `cartitems`
--
ALTER TABLE `cartitems`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- AUTO_INCREMENT cho bảng `carts`
--
ALTER TABLE `carts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT cho bảng `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT cho bảng `chatbot_messages`
--
ALTER TABLE `chatbot_messages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `customers`
--
ALTER TABLE `customers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT cho bảng `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=89;

--
-- AUTO_INCREMENT cho bảng `order_details`
--
ALTER TABLE `order_details`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=107;

--
-- AUTO_INCREMENT cho bảng `payments`
--
ALTER TABLE `payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT cho bảng `promotions`
--
ALTER TABLE `promotions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT cho bảng `promotion_details`
--
ALTER TABLE `promotion_details`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- AUTO_INCREMENT cho bảng `promotion_images`
--
ALTER TABLE `promotion_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT cho bảng `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT cho bảng `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=44;

--
-- AUTO_INCREMENT cho bảng `user_vouchers`
--
ALTER TABLE `user_vouchers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `vouchers`
--
ALTER TABLE `vouchers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `books`
--
ALTER TABLE `books`
  ADD CONSTRAINT `books_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `book_images`
--
ALTER TABLE `book_images`
  ADD CONSTRAINT `book_images_ibfk_1` FOREIGN KEY (`book_id`) REFERENCES `books` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `cartitems`
--
ALTER TABLE `cartitems`
  ADD CONSTRAINT `cartitems_ibfk_1` FOREIGN KEY (`cart_id`) REFERENCES `carts` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `cartitems_ibfk_2` FOREIGN KEY (`book_id`) REFERENCES `books` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `carts`
--
ALTER TABLE `carts`
  ADD CONSTRAINT `carts_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `chatbot_messages`
--
ALTER TABLE `chatbot_messages`
  ADD CONSTRAINT `chatbot_messages_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `customers`
--
ALTER TABLE `customers`
  ADD CONSTRAINT `customers_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `order_details`
--
ALTER TABLE `order_details`
  ADD CONSTRAINT `order_details_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_details_ibfk_2` FOREIGN KEY (`book_id`) REFERENCES `books` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `promotion_details`
--
ALTER TABLE `promotion_details`
  ADD CONSTRAINT `promotion_details_ibfk_1` FOREIGN KEY (`promotion_id`) REFERENCES `promotions` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `promotion_details_ibfk_2` FOREIGN KEY (`book_id`) REFERENCES `books` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `promotion_images`
--
ALTER TABLE `promotion_images`
  ADD CONSTRAINT `promotion_images_ibfk_1` FOREIGN KEY (`promotion_id`) REFERENCES `promotions` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `user_vouchers`
--
ALTER TABLE `user_vouchers`
  ADD CONSTRAINT `user_vouchers_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `user_vouchers_ibfk_2` FOREIGN KEY (`voucher_id`) REFERENCES `vouchers` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
