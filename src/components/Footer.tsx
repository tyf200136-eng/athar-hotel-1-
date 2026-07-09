import { navLinks } from "../data/content";

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-bg-alt pt-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-16 md:grid-cols-3">
        <div>
          <h3 className="font-display mb-4 text-lg text-text">التنقل</h3>
          <ul className="space-y-2 text-sm text-muted">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display mb-4 text-lg text-text">تواصل</h3>
          <p className="text-sm text-muted">تواصل معنا:</p>
          <a
            href="mailto:hello@athar.sa"
            className="text-sm text-accent hover:underline"
          >
            hello@athar.sa
          </a>
          <p className="mt-4 text-sm text-muted">الدرعية، الرياض، السعودية</p>
        </div>

        <div>
          <h3 className="font-display mb-4 text-lg text-text">تابعنا</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <a href="#" className="hover:text-accent">
                إنستغرام
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-accent">
                بينتيريست
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative select-none px-4 text-center leading-[0.8]">
        <span className="font-display block text-[26vw] text-accent/10 md:text-[20vw]">
          أثر
        </span>
      </div>

      <div className="clay-divider" />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-muted md:flex-row">
        <span>© {new Date().getFullYear()} أثر. جميع الحقوق محفوظة.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-accent">
            سياسة الخصوصية
          </a>
          <a href="#" className="hover:text-accent">
            الشروط والأحكام
          </a>
        </div>
      </div>
    </footer>
  );
}
