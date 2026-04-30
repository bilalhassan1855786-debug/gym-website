import Image from 'next/image'

export default function Trainers() {
  return (
    <section id="trainers" className="py-20 bg-gray-100 px-10">
      <h3 className="text-4xl font-bold text-center mb-14">Our Trainers</h3>

      <div className="grid md:grid-cols-3 gap-10">
        {['trainer1.jpg','trainer2.jpg','trainer3.jpg'].map((img, i) => (
          <div key={i} className="text-center">
            <Image src={`/${img}`} alt="" width={300} height={300} className="rounded-full mx-auto"/>
            <h4 className="mt-4 text-xl font-bold">Trainer {i+1}</h4>
          </div>
        ))}
      </div>
    </section>
  )
}