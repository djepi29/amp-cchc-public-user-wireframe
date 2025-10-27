import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-300 px-6 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-sm font-semibold text-black mb-4">About</h3>
            <p className="text-sm text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-black mb-4">Contact</h3>
            <p className="text-sm text-gray-600">
              Email: info@cchc.com<br />
              Phone: (555) 123-4567
            </p>
          </div>

          {/* Privacy */}
          <div>
            <h3 className="text-sm font-semibold text-black mb-4">Privacy</h3>
            <Link href="#" className="text-sm text-gray-600 hover:text-black">
              Privacy Policy
            </Link>
          </div>

          {/* Terms */}
          <div>
            <h3 className="text-sm font-semibold text-black mb-4">Terms</h3>
            <Link href="#" className="text-sm text-gray-600 hover:text-black">
              Terms of Service
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-300 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-600">
            © 2024 CCHC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
