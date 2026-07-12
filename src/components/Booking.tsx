import { useEffect, useMemo, useState } from "react";
import { rooms } from "../data/content";

function nightsBetween(inDate: string, outDate: string) {
  if (!inDate || !outDate) return 0;
  const a = new Date(inDate);
  const b = new Date(outDate);
  const diff = Math.round((b.getTime() - a.getTime()) / 86400000);
  return diff > 0 ? diff : 0;
}

export default function Booking() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [roomId, setRoomId] = useState(rooms[0].id);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (rooms.some((r) => r.id === detail)) setRoomId(detail);
    };
    window.addEventListener("athar:selectRoom", handler);
    return () => window.removeEventListener("athar:selectRoom", handler);
  }, []);

  const room = rooms.find((r) => r.id === roomId)!;
  const nights = useMemo(
    () => nightsBetween(checkIn, checkOut),
    [checkIn, checkOut]
  );
  const total = nights * room.price;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="booking" className="w-full py-24 md:py-32">
      <div className="mx-auto max-w-2xl px-6">
        <span className="mb-3 block text-center text-xs tracking-[0.3em] text-muted">
          احجز إقامتك
        </span>
        <h2 className="font-display mb-10 text-center text-3xl text-text md:text-4xl">
          نرحّب بكم في أثر
        </h2>

        <div className="metallic-card p-8 md:p-10">
          {submitted ? (
            <div className="relative py-10 text-center">
              <p className="font-display mb-3 text-2xl text-accent">
                شكرًا لك
              </p>
              <p className="text-base leading-7 text-muted">
                تم استلام طلبك. سيتواصل معك فريق أثر خلال 24 ساعة لتأكيد
                التفاصيل.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-bold text-accent underline underline-offset-4"
              >
                حجز آخر
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="relative grid grid-cols-1 gap-5 md:grid-cols-2"
            >
              <label className="flex flex-col gap-2 text-sm text-muted">
                تاريخ الوصول
                <input
                  required
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="rounded-xl border border-accent-gold/40 bg-white/50 px-4 py-3 text-text outline-none focus:border-accent"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm text-muted">
                تاريخ المغادرة
                <input
                  required
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="rounded-xl border border-accent-gold/40 bg-white/50 px-4 py-3 text-text outline-none focus:border-accent"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm text-muted">
                نوع المسكن
                <select
                  value={roomId}
                  onChange={(e) => setRoomId(e.target.value)}
                  className="rounded-xl border border-accent-gold/40 bg-white/50 px-4 py-3 text-text outline-none focus:border-accent"
                >
                  {rooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} — {r.price.toLocaleString("ar-SA")} ريال
                    </option>
                  ))}
                </select>
              </label>

              <div className="flex flex-col gap-2 text-sm text-muted">
                عدد النزلاء
                <div className="flex items-center gap-4 rounded-xl border border-accent-gold/40 bg-white/50 px-4 py-2.5">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-accent-gold/50 text-accent"
                    aria-label="إنقاص عدد النزلاء"
                  >
                    −
                  </button>
                  <span className="w-4 text-center text-text">{guests}</span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(8, g + 1))}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-accent-gold/50 text-accent"
                    aria-label="زيادة عدد النزلاء"
                  >
                    +
                  </button>
                </div>
              </div>

              <label className="flex flex-col gap-2 text-sm text-muted">
                اسم النزيل
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded-xl border border-accent-gold/40 bg-white/50 px-4 py-3 text-text outline-none focus:border-accent"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm text-muted">
                رقم الجوال
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="05xxxxxxxx"
                  className="rounded-xl border border-accent-gold/40 bg-white/50 px-4 py-3 text-text outline-none focus:border-accent"
                />
              </label>

              <div className="clay-divider col-span-1 my-2 md:col-span-2" />

              <div className="col-span-1 flex items-center justify-between text-sm text-muted md:col-span-2">
                <span>
                  {nights > 0
                    ? `${nights} ليالٍ × ${room.price.toLocaleString(
                        "ar-SA"
                      )} ريال`
                    : "اختر تواريخ الإقامة"}
                </span>
                <span className="font-display text-xl text-accent">
                  {total > 0 ? `${total.toLocaleString("ar-SA")} ريال` : "—"}
                </span>
              </div>

              <button
                type="submit"
                className="col-span-1 mt-2 rounded-full bg-accent px-6 py-3.5 text-base font-bold text-bg transition hover:-translate-y-0.5 hover:shadow-lg md:col-span-2"
              >
                تأكيد الحجز
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
