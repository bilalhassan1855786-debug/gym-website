export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-10 text-center">
      <h3 className="text-4xl font-bold mb-14">Pricing Plans</h3>

      <div className="grid md:grid-cols-3 gap-10">
        {['Basic','Standard','Premium'].map((plan, i) => (
          <div key={i} className="border p-8 rounded shadow">
            <h4 className="text-2xl font-bold mb-4">{plan}</h4>
            <p className="text-3xl font-bold mb-6">$49/mo</p>
            <button className="bg-black text-white px-6 py-2 rounded">Choose</button>
          </div>
        ))}
      </div>
    </section>
  )
}