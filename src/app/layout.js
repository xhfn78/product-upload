import "./globals.css";

export const metadata = {
  title: "마켓플레이스 - 중고거래",
  description: "안전하고 편리한 중고거래 플랫폼",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        {/* 네비게이션 헤더 */}
        <header className="border-b sticky top-0 bg-white z-50">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* 로고 */}
              <div className="flex items-center">
                <a href="/" className="text-xl font-bold text-blue-600">
                  마켓플레이스
                </a>
              </div>

              {/* 검색바 */}
              <div className="flex-1 max-w-md mx-8">
                <input
                  type="search"
                  placeholder="상품을 검색하세요"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* 메뉴 */}
              <div className="flex items-center space-x-4">
                <a
                  href="/products/new"
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors font-medium"
                >
                  판매하기
                </a>
                <a
                  href="/my/products"
                  className="text-gray-700 hover:text-gray-900 font-medium"
                >
                  내 상품
                </a>
                <a
                  href="/chat"
                  className="text-gray-700 hover:text-gray-900 font-medium"
                >
                  채팅
                </a>
                <a
                  href="/profile"
                  className="text-gray-700 hover:text-gray-900 font-medium"
                >
                  내 정보
                </a>
              </div>
            </div>
          </nav>
        </header>

        {/* 메인 컨텐츠 */}
        <main className="min-h-screen bg-gray-50">{children}</main>

        {/* 푸터 */}
        <footer className="bg-gray-800 text-white mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">마켓플레이스</h3>
                <p className="text-gray-400 text-sm">
                  안전하고 편리한 중고거래 플랫폼
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">고객센터</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>
                    <a href="/help" className="hover:text-white">
                      자주 묻는 질문
                    </a>
                  </li>
                  <li>
                    <a href="/notice" className="hover:text-white">
                      공지사항
                    </a>
                  </li>
                  <li>
                    <a href="/contact" className="hover:text-white">
                      문의하기
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">정책</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>
                    <a href="/terms" className="hover:text-white">
                      이용약관
                    </a>
                  </li>
                  <li>
                    <a href="/privacy" className="hover:text-white">
                      개인정보처리방침
                    </a>
                  </li>
                  <li>
                    <a href="/safe-trade" className="hover:text-white">
                      안전거래 가이드
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
              <p>&copy; 2025 마켓플레이스. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
