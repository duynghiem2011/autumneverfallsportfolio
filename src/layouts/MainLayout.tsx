import Views from '@/views/Views'
// import { BackgroundMusic } from '@/components/shared'

const MainLayout = () => {
  return (
    <>
      <div className="max-w-[1920px] mx-auto flex flex-col px-2 3xl:px-3">
        <main className="min-h-screen relative">
          <Views />
        </main>
      </div>
      {/* <BackgroundMusic /> */}
    </>
  )
}

export default MainLayout


