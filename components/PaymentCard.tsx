export default function PaymentCard({ shine = false }: { shine?: boolean }) {
  return (
    <div className="pcard">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="pcard-img" src="/assets/ui/landscape.png" alt="" />
      <div className="pcard-tint" />
      <p className="pcard-word">UNOPAY</p>
      <div className="pcard-chip" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="pcard-contacts" src="/assets/ui/chip-contacts.svg" width={24} height={17} alt="" />
      <p className="pcard-type">{"PRIVATE  /  DEBIT"}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="pcard-mark" style={{ left: 258 }} src="/assets/ui/network-rust.svg" alt="" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="pcard-mark" style={{ left: 271 }} src="/assets/ui/network-gold.svg" alt="" />
      {shine && <div className="pcard-shine" />}
    </div>
  );
}
