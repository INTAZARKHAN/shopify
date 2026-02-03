export default function Footer() {
  return (
    <footer className="border-t mt-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8 text-sm">
        
        {/* About */}
        <div>
          <h4 className="font-semibold mb-2">Intazar Solutions</h4>
          <p className="text-gray-600 leading-relaxed">
            We design scalable digital systems that help
            businesses grow with confidence.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-semibold mb-2">Company</h4>
          <ul className="space-y-1 text-gray-600">
            <li>Solutions</li>
            <li>Process</li>
            <li>Industries</li>
            <li>Case Studies</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-semibold mb-2">Connect</h4>
          <div className="flex flex-col gap-1 text-gray-600">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              TikTok
            </a>
            <a
              href="https://wa.me/923461731419"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a
              href="https://web.facebook.com/profile.php?id=61580219716014"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 py-4">
        © {new Date().getFullYear()} Intazar Solutions. All rights reserved.
      </div>
    </footer>
  )
}
