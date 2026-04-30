import Image from 'next/image'

export default function Programs() {
  return (
    <section id="programs" className="py-20 px-10">
      <h3 className="text-4xl font-bold text-center mb-14">Our Programs</h3>

      <div className="grid md:grid-cols-3 gap-10">
        {['program1.jpg','program2.jpg','program3.jpg'].map((img, i) => (
          <div key={i} className="shadow-lg rounded overflow-hidden">
            <Image src={`/${img}`} alt="" width={500} height={400} />
            <div className="p-6">
              <h4 className="text-xl font-bold mb-2">Program {i+1}</h4>
              <p>High intensity training for best results.</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}