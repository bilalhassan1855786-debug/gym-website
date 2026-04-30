import Image from 'next/image'

export default function Hero() {
  return (
    <section className="h-screen relative">
      <Image
        src="/hero.jpg"
        alt="gym"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/60 flex items-center">
        <div className="text-blue-400 px-10">
          <h2 className="text-6xl font-bold mb-6">Build Your Body</h2>
          <p className="text-lg mb-6 max-w-xl">
            Transform your physique with professional trainers and modern equipment.
          </p>
          <button className="bg-red-600 px-6 py-3 rounded">Join Now</button>
        </div>
      </div>
    </section>
  )
}