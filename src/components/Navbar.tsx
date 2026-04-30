export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-6 absolute w-full text-white z-50">
      <h1 className="text-2xl font-bold">GYM</h1>
      <div className="space-x-8">
        <a href="#programs">Programs</a>
        <a href="#trainers">Trainers</a>
        <a href="#pricing">Pricing</a>
      </div>
    </nav>
  )
}