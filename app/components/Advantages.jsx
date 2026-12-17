// ליטוש לעמודי השירות: במקום אימוג'י, הנתון של כל יתרון בקרנטינה; בלי כרטיסים עם צל
const Advantages = ({ items }) => (
  <div className="py-16 px-6 lg:px-24">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12 text-right">
      {items.map((a) => (
        <div key={a.title}>
          <div className="font-display text-[3.6rem] leading-[0.9] font-bold text-[#092274]">{a.figure}</div>
          <h3 className="text-xl font-bold text-[#001c55] mt-3 mb-2">{a.title}</h3>
          <p className="text-gray-600 leading-relaxed">{a.description}</p>
        </div>
      ))}
    </div>
  </div>
);
export default Advantages;
