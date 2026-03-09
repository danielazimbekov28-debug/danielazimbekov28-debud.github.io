'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "9b6c08f9168373bb98e8bded5c031506",
".git/config": "a92de21a8bf24b83d9980d3ff22fe476",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "256a6ab74fee21ec4b2c25e13b2c5332",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "11cbc9d3144a186e3e8ce1094da14fe3",
".git/logs/refs/heads/main": "5cc8cc4b7fe0ad40128e034875544214",
".git/logs/refs/remotes/origin/main": "b6593d88a8880d8236b72ce2069f987e",
".git/objects/01/aea93398356661c35b039dc45089d10de906cd": "96ff41b1e23d727a678738873a603398",
".git/objects/03/7840b7ac89e3395ba93a8ad1859f98261622ea": "f9267ce1947e1929d77cfb6323b2691e",
".git/objects/04/9c5744670175beb863ad3b91117b0a1f26611b": "53a45d7e27eea6b6016227833d6f17fc",
".git/objects/06/202209afefc67b7ea4797525ca2b8393b6a6e8": "b4a84e9b4419d1eed8a8c53ccab2e2f6",
".git/objects/07/6817a6e435bb3bd867dee95713b0c3f3e14964": "9fce9c282f89a4633c03229d5909d1ce",
".git/objects/08/27c17254fd3959af211aaf91a82d3b9a804c2f": "360dc8df65dabbf4e7f858711c46cc09",
".git/objects/0b/7a783890ffdc2927e4ce6ff45c3014974b174e": "ab256286d74654c2449d1a89d0a1bb92",
".git/objects/13/e27c9ef692536539203fb1dc43a1ec3cf814e8": "89a2cf914a2520c5dabca9bd011d4fa2",
".git/objects/19/ca082dd96a99a4607b08c911843c287bc0ac26": "21519af42d7f89b1fbb2991c4c70ad2c",
".git/objects/1c/daba62df225597cdc42834eac6b74973727e29": "90a0e3063fc0d06882d53cd89a2a5b03",
".git/objects/23/93be879913018112a6e388144dabb64040914b": "a94a504de9f0d894ee7a3771c3f24925",
".git/objects/27/ae437c4645db6131e7d15e2051ee3776d07444": "bc389d4f8e23e5cb5758ee0eea0aa3f0",
".git/objects/28/a8a5dad43d422cc1fb4d1a0309f0917905b779": "e432e07feb74682abc7e8ad4e99f389e",
".git/objects/29/ca6ca96dab8b01961e0f37d7438345310d44b3": "930cd9357b0ee96a28558c8cf4d2d0e5",
".git/objects/31/5e0836763597584513500dd0da7647435186b2": "d51fa839d32dbf402788b39858265084",
".git/objects/38/1f4c424ac855ee06aae65cde0e64547ee9a627": "9f7f074631fd7773e5ad9704668bdc9f",
".git/objects/3a/4e344c11a36fe3e0a9ecc84806ddc9e0504bf4": "756b349e569fb52d25047d1bfecf3760",
".git/objects/3a/8cda5335b4b2a108123194b84df133bac91b23": "1636ee51263ed072c69e4e3b8d14f339",
".git/objects/3c/21998498ea07169262314450ce1bf54df8d445": "b8ebdb2ced7db6550cb79f0dc3e8dcb3",
".git/objects/3d/9c9a6ef35b7212577451cf982baea12a131576": "043fb373fce974ce2800d2c62dc09c8d",
".git/objects/41/d56ac715c5f7e246c5488114f1127f50e6aa39": "3a9e92991a7ac91bbcc8ef7ec951043c",
".git/objects/44/316e0945c1d13178280937af1cbcdb496c0694": "7029e0824d4d1c8c1dfab73f63b000d1",
".git/objects/45/30ab04d2b693e0de53fd159eb3cc4a06c66251": "5ffaad126c9a79de6430e98f846cb0c9",
".git/objects/46/4ab5882a2234c39b1a4dbad5feba0954478155": "2e52a767dc04391de7b4d0beb32e7fc4",
".git/objects/47/cbd9bf71788ba6abaf5ffcaa600bd8eba91ec2": "6da29d97bb749821fadcabe67dc3077a",
".git/objects/48/ea7ed4cfe8ddc14facf941639fa1a824b831b0": "cbbe9a240db40d1d12de762f4c2ab00c",
".git/objects/4a/0f9c42960bf9b6fd82950e944918c932725d10": "c96b3572c1332c3c2edce9561a774c07",
".git/objects/4b/49d8296afd5ea377b0bec1d82c595712f32d04": "de3ade4e0bb57cea35c0d7d673d2f73b",
".git/objects/51/03e757c71f2abfd2269054a790f775ec61ffa4": "d437b77e41df8fcc0c0e99f143adc093",
".git/objects/54/8a97a42cc3deeb944dc38e206dcbd2c7e032ff": "10673ad782e05098208ed08b54e1d6ff",
".git/objects/5a/0ae02ddf4e8def046a2252853e694c767481d0": "f8a9d256d2a896ce4e88b63de23dcea3",
".git/objects/5d/0cab08d9e135838d33e5e4728276835e5fa58c": "de90b9fd7756e1c9cbb7a853073a7950",
".git/objects/5d/aa7498bc8624f13ecae5990b93a9ea66f21162": "7d92979ad46221949192d66883d12369",
".git/objects/5e/650511f28e5c31cda735424b8804dc41a6e9b4": "15d219475f2421320a50af02a7f3546b",
".git/objects/61/eb9fb0550533d637d3b05731bd6ac49c0c7c26": "71e05607d659f5e8a93592aa6ee14ad2",
".git/objects/62/0d2331c7e1a2c0fcdbd0f30c85f5e851ccfc61": "b0383a525bbef1460f558de2b3fff316",
".git/objects/65/7b6992622a2d98c1b89bac1712cf26b6d24bb9": "704f9f887b7aa7434cf9227212fc3c20",
".git/objects/68/43fddc6aef172d5576ecce56160b1c73bc0f85": "2a91c358adf65703ab820ee54e7aff37",
".git/objects/6a/af50af761e38ee9d3f65e5a13c859aab841f8e": "7be7c6c68346141012d765afd9c52cf9",
".git/objects/6a/ecde7b412949ea60cc2de0f3c61f9f5d31bc05": "a682a0ab54f6866a2424833dab63ef0c",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/6b/9c0ae7791a0bff6b5d3a076cfd2fd20b359f5e": "3f27ff52fa363fae49a7ea62160b905d",
".git/objects/6f/7661bc79baa113f478e9a717e0c4959a3f3d27": "985be3a6935e9d31febd5205a9e04c4e",
".git/objects/70/8857df3fdd079e8bf5c66b1022311584334f75": "02837b4c3b834b4b078f87396c744bcc",
".git/objects/72/39347375f8eb43315a0f21c56626605c94808b": "f5ac4a05f151574922ae5c255533371f",
".git/objects/79/17365a9fbfff0030e08f01c62ac3f777762e24": "bc35e8e6970bc6392266abf838615293",
".git/objects/7c/3463b788d022128d17b29072564326f1fd8819": "37fee507a59e935fc85169a822943ba2",
".git/objects/7c/7de1f57d6cea554f75ba635f876ce9e63f086f": "04e4386d982da2e08c7019335396614f",
".git/objects/7e/3c1d3dc900d85db1f7f4663dc485129d1c0fec": "817b0601325b6fc176102beaf5696a17",
".git/objects/80/e897fc67418100220676b4b31ea442916da37c": "b31b134a7ae0fb693870d9b076696500",
".git/objects/83/0fac3a6ffc0e31e738a5c2e5c28470534c19d9": "c016639c916ec8bb7ccc9bfdfa5d82b4",
".git/objects/85/63aed2175379d2e75ec05ec0373a302730b6ad": "997f96db42b2dde7c208b10d023a5a8e",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8e/21753cdb204192a414b235db41da6a8446c8b4": "1e467e19cabb5d3d38b8fe200c37479e",
".git/objects/90/2115dddad7526c09ea5ca001c6ab63c89b1557": "7148ee2b938e949ce5ff8dae1a964781",
".git/objects/91/55837c696092911fce449aa9ae99983a6b5245": "42566a15480f9ae87a87a4aab103c208",
".git/objects/92/a168b51b7650afe30b9a2e2d8ab4c5fd50e404": "d8e7cf0f4a15a6eb9da88495ee951cfd",
".git/objects/93/b363f37b4951e6c5b9e1932ed169c9928b1e90": "c8d74fb3083c0dc39be8cff78a1d4dd5",
".git/objects/98/2dd133920a56d122faa4ac8616e7184fc35810": "46b4f0238ad5249e401b29c1ca6ded3a",
".git/objects/9b/ce89a2427043d51d39cbd9940895d7bc12ca3a": "53f578a89ba76861ca3c5f796371280a",
".git/objects/9c/e8007a4b53f5b061bc3959c8b9cb269f508b97": "9c7170aec727976788b8e6b08a8677ca",
".git/objects/a0/c3244fb5f309433f04c7bb8acf994db9a3af79": "ee9af05eabd06d216c36fab081031224",
".git/objects/a1/2370f56a853e7ce6435ee84d96cd3d5792f1a6": "3e5379c340daaf8fe6d2db52bc029f8b",
".git/objects/a5/80cfbea8cae2bc23f2dea3fe313175b6bf42e9": "d290eb4a20bdc950100caf5941ee9a10",
".git/objects/a7/3f4b23dde68ce5a05ce4c658ccd690c7f707ec": "ee275830276a88bac752feff80ed6470",
".git/objects/a7/df42467ec6be8db506dfd546561a876e8a803c": "ee6f0e58304459304fddf591f1a30fc7",
".git/objects/a9/c5e9c16d748543dc114625cc14e9ea1cfa073a": "d270cda401dabea5e8192764fbf66ec3",
".git/objects/aa/c26e576d05afbdf797f83655104e87ac783af2": "a05829b1afdbd1192068641c82aa0029",
".git/objects/aa/c76006ffedf805721c4dc0963ce6132aba226a": "64b7c67f6e470ea996eceb16c69dc24d",
".git/objects/ad/ced61befd6b9d30829511317b07b72e66918a1": "37e7fcca73f0b6930673b256fac467ae",
".git/objects/b5/80ccc8a9a2fabd375b7388dc54f628c80861dc": "e589b17b6d2b049f0f632d59d89b37c8",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/b9/3e39bd49dfaf9e225bb598cd9644f833badd9a": "666b0d595ebbcc37f0c7b61220c18864",
".git/objects/bb/78591d2a5f7d1adef013a853e4468e3cf70406": "355acb820e044deb87569c7b1263b500",
".git/objects/bb/90278798223f27bbebd1fcf0bdcfbb53bcc5e5": "a699c106140d320bf806838e9291776b",
".git/objects/bc/5312b180f845d175b126dbf38d681af45bac4d": "346d9dbd4aa44bf8ca1a329ca823053a",
".git/objects/c4/9a323ac9697bde703fb7ff7ad4ff05a5a08ccc": "7737c01d0ce45258d490c95ee6889737",
".git/objects/c6/babcdd54ac58c9ec043abd062da743d9cc18fd": "30a026fdb8aa29e395aa2a9352153983",
".git/objects/c6/bb11268c0298fe05633e1457616906367d8ac0": "d04f9423fe9f615e8bf67b1a6de0ec47",
".git/objects/c8/3af99da428c63c1f82efdcd11c8d5297bddb04": "144ef6d9a8ff9a753d6e3b9573d5242f",
".git/objects/c9/abc2faf39327bd70123533978c990234c8213c": "a2d98f55ded5e5ac1eb9305987290f40",
".git/objects/cc/f5bb519f55d50db3b1bb1f911f0835132a5868": "3e6e2a3305d048052fcf12fd10992fec",
".git/objects/d0/7bf7caa531ae95cb659508fe4106b3de8e1aaf": "b74c18a00e8ea0f0c5cf6f853ad3baa1",
".git/objects/d1/e938159631d6d3a6ae282b4ce072d385b242e4": "eb9b0ac44edbe39ecc4ee93c5ecf510b",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d5/6284590999b5de4481e832c3e98f2ec9ffa24f": "1235a784adeaea01f4eb8dc8a3f123d1",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/d6/a81fd5fb7c207b4f45a40247741f7dc33a3742": "2bb4e899b2823c87312103783f1144c0",
".git/objects/d7/7cfefdbe249b8bf90ce8244ed8fc1732fe8f73": "9c0876641083076714600718b0dab097",
".git/objects/d8/ac3b2b403c1343967294f68c736e5e6b76119d": "fd478af0652717bd5170557823995ec6",
".git/objects/d9/5b1d3499b3b3d3989fa2a461151ba2abd92a07": "a072a09ac2efe43c8d49b7356317e52e",
".git/objects/dd/29b9390fb623ab8526b199c3aa2b785c12867c": "7e56b86935e5bcf94abf139e778c355e",
".git/objects/dd/9e53e774b01743632f23cc15fcc8089bc6c983": "f547afee2038f4c0ba751622805d24d6",
".git/objects/dd/d5b3006c669bbc5c750e00d70121e5f3c6a1ae": "4f6bbc7566cfe3294b8d404efbd59704",
".git/objects/e1/05b49e99fc6390ddd75237caa7bf5ee6d3ae75": "1e053a0afeb67579156b8befe08b1fdd",
".git/objects/e1/b181247080743d3ff919340260c19daca66f8c": "e60071cef7d955394649fdd1775fc9ac",
".git/objects/e2/482828a08382d6abc09bdd068b84d5da5ce919": "9574a34e2abbfcafd83c102f65f40cee",
".git/objects/e6/d307a2cff16178125193f62cb2e42778052576": "539c6b37aadafc230084705ac5e2d903",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/ea/f32c4fd161445fd9c2cbb99f36cd351a1da091": "1d9afde63eabe66c70517e447dbeb14b",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/ed/e3f72d47652018e0812f31bbd6cdba8fd41196": "32a423d5dc3836192bfd0c493c5a8677",
".git/objects/ef/48736c0ca2fd0faeca70d32c8bff8e9698535e": "7811610545f788f738f181d80ab39ee2",
".git/objects/f3/3e0726c3581f96c51f862cf61120af36599a32": "afcaefd94c5f13d3da610e0defa27e50",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f5/ccc8c8f6878b350884e96f0d926ebc6439e6c9": "3109eda0b7284d17fefd0ffc5b4bdbfb",
".git/objects/f6/e6c75d6f1151eeb165a90f04b4d99effa41e83": "95ea83d65d44e4c524c6d51286406ac8",
".git/objects/fd/05cfbc927a4fedcbe4d6d4b62e2c1ed8918f26": "5675c69555d005a1a244cc8ba90a402c",
".git/objects/fe/67d7964b2186cbe32491eb1b744a9458a4cd0c": "6de1fa595afe9ed0e209c3dd78d371bf",
".git/refs/heads/main": "a59177926f7684237f9101649aee58a5",
".git/refs/remotes/origin/main": "a59177926f7684237f9101649aee58a5",
"assets/AssetManifest.bin": "ab989f692c6a9ad4372f0ffa0d955975",
"assets/AssetManifest.bin.json": "289bab610cfdb144aceee71be0d7631f",
"assets/assets/a.png": "87c19dc2874bb7af4190c2980f424a81",
"assets/assets/AA.png": "c3a1f9cd778e75b75ffd23a734c0d2ec",
"assets/assets/aaa.png": "390e1fd8cdc063925ea01191ba7290bf",
"assets/assets/bank.png": "ac5b1d63265f0861abd8c7b6bc2f7291",
"assets/assets/Button.png": "af840d665f9f255f85dca7db32529601",
"assets/assets/c.png": "54caf3b11fc667f7fa261bb2ea33306e",
"assets/assets/cart.png": "bfdc65ae846bf0b7b664b93ecef9e286",
"assets/assets/ccc.png": "54caf3b11fc667f7fa261bb2ea33306e",
"assets/assets/chess.png": "1e4e46fe8aca13442be2c36365241932",
"assets/assets/coffe.png": "a009fd47c51947984fcfa70e01c0dbf4",
"assets/assets/coffe1.png": "3ba84abac7efc51def60495cc8c6ef6c",
"assets/assets/cola.png": "0752904d74f56f11caf51acb0fc8c5b5",
"assets/assets/content.jpg": "54caf3b11fc667f7fa261bb2ea33306e",
"assets/assets/cucumbers.png": "5ebb1cde0086e948f4174a5472961b59",
"assets/assets/diisk.png": "c8872221ce44714b0c4c312e9d6e754c",
"assets/assets/Disk.png": "b46e56169d8e5eee2fa7479eba861905",
"assets/assets/enter.png": "a003ff3c2894f48be4433e31b06b5ffc",
"assets/assets/ff.png": "89b17df31a8f61f5472da82b834d0964",
"assets/assets/fff.png": "4fa4621fbfd9fd038e182858f4bad9c0",
"assets/assets/food.png": "9e887dbdc21d345be1dc93410ef56190",
"assets/assets/gggg.png": "0f1ccf4cea6f36ad98b334f2a43056ad",
"assets/assets/gift.png": "f30211956ae8e3f3fe3f376c42a42583",
"assets/assets/google.png": "0f1ccf4cea6f36ad98b334f2a43056ad",
"assets/assets/grok.png": "3c2d46525022b49657f71b8c9ca13add",
"assets/assets/Group%2520230.png": "913b0317a70a8aa246e16da7b27964b6",
"assets/assets/Group.png": "5a27f3a82e71d8ab4980525fdbab4ae8",
"assets/assets/Group1.png": "4b43b66abe87b56261c4f0f879831eec",
"assets/assets/Group232.png": "a76de539ddcf1187b8bc01332e4327fa",
"assets/assets/Group234.png": "d2a40b2c4bb14b7a25c71b610a86cf5d",
"assets/assets/Group236.png": "72507516ad4e28370ce8d287fe624c93",
"assets/assets/Group240.png": "99d08055f9a4ef2b39b41a5e38fdf68e",
"assets/assets/i.png": "478b5d202a516da91d4f62f673045cd3",
"assets/assets/image.png": "780320f5fe3bb9bad47de247c2c37157",
"assets/assets/images.png": "4bffe62947b9f037241a2d1beab4556f",
"assets/assets/kola.png": "2e82b8414fdd2fe0e45aa6e5442812f6",
"assets/assets/lll.png": "d05b011bbcbfdd852274555320fff183",
"assets/assets/Logo.png": "329f9849d57412fc8fc563180b6f7564",
"assets/assets/medic.png": "893bd6c1419903333aad5ed2158912f2",
"assets/assets/mm.png": "3b4406eaa7b756d6fc03c0cb1cfd65b9",
"assets/assets/mmm.png": "2f2354d1f6adad472343d00ecf00a74c",
"assets/assets/mnm.zip": "f87a03140326e9958f152bfab82e08ab",
"assets/assets/mor.png": "86ba5530339b7ea02a847ac195915099",
"assets/assets/more.png": "a97cae1c6db86d4a3e5691c3a54fe5a3",
"assets/assets/n.png": "98f36912920d1d440d426a65f6e249d5",
"assets/assets/nn.png": "ba79faed00a237b74557c5aa44732335",
"assets/assets/o.png": "d5e00e667d664479128bd8f2939c7b9a",
"assets/assets/pepsi.png": "9dd7c9bd64e3ff5d497283a6116d6cf0",
"assets/assets/pp.png": "c7e85564a5e3f04243c7aeba85c41ed5",
"assets/assets/ppp.png": "bf12909b66e21d5a26a2dbee4b965d82",
"assets/assets/qqq.png": "9e9956f5dab21ce37887c3d750b8b36a",
"assets/assets/r.png": "1649f65ac1dd838480a29b31664612e1",
"assets/assets/red.png": "1d653d84d8f73d62b104c8edaf35dd16",
"assets/assets/rent.png": "7c6a6fccc0437a4ffe02a84c9f7e3256",
"assets/assets/Savind.png": "266105f97db77ea49a86335bfa13b87a",
"assets/assets/Snacks.png": "3ab2a6277fe1474dc61d0d27703a2315",
"assets/assets/sok.png": "b643d849e0d9df56496d0a649375c16c",
"assets/assets/sprite.png": "8ab99dd734671820b8114d7733c4e296",
"assets/assets/tomato.png": "3ed963663d754bdbba3e6b699a2cb147",
"assets/assets/Trans.png": "68f99e66e7cd61a5adda7704f6236473",
"assets/assets/ttt.png": "2f2354d1f6adad472343d00ecf00a74c",
"assets/assets/u.png": "e65189400bb37d0d254cf6bc3366ae8c",
"assets/assets/UUU.zip": "58a208159632d56f667cb795d2916168",
"assets/assets/UUUU.zip": "efd5e586b9d436b02e73ba17f8326354",
"assets/assets/Vector.png": "d7a534e3b1c6a9f44da487b1444789ad",
"assets/assets/vector2.png": "a259d06de87248307da503c9ac378f4e",
"assets/assets/vector3.png": "0522f758271091fc85345c1d94f16d6a",
"assets/assets/vector4.png": "b333a3235a2fb1e6d6690ff30ce54ecd",
"assets/assets/Vector5.png": "53d8f27e9154a780633a0cbe113580e3",
"assets/assets/vv.png": "eaea6c240ebbc9335831387ae96cf3a7",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "58633a0b3e47e238765ac608541b381e",
"assets/NOTICES": "c096ecb69cbb0d17d0bf5243e00525f9",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "afdb0989247090351562ca7c1858bc0f",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "b818b691f10f32a69bb9c7682edde02b",
"/": "b818b691f10f32a69bb9c7682edde02b",
"main.dart.js": "1158e9fab471ec78219e176564133852",
"manifest.json": "eb54b1f3b1f6daaedfe3e57fb8b01956",
"version.json": "2afd601ecc3bc3c635373bf762083d52"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
