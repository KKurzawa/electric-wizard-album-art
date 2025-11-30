import './App.css'
import WizardOne from '../public/Images/WizardOne.png'
import WizardTwo from '../public/Images/WizardTwo.png'
import Title from '../public/Images/ElectricWizardTitleFive.png'
import KrisKurzawa from '../public/Images/KrisKurzawaTwo.png'
import Space from '../public/Images/Space.jpg'

const App = () => {
  return (
    <main className='flex justify-center items-center h-full'>
      <div className='semi-circle-one'></div>
      <article className='album-container flex flex-col justify-center items-center py-10 w-full h-full bg-black'>
        <img src={KrisKurzawa} width='700px' className='name top-14 bg-transparent' />
        <img src={WizardTwo} width='300px' className='wizard-pic relative' />
        <img src={Title} width='600px' className='title relative bottom-2 bg-transparent' />
      </article>
      <div className='shape-one z-20 top-40 left-20'></div>
      <div className='shape-two z-20 bottom-40 right-20'></div>
      <div className='shape-three z-20 bottom-20 left-40'></div>
      <div className='shape-four z-20 bottom-5 left-10'></div>
      <div className='shape-five z-20 top-60 right-40'></div>


    </main>
  )
}

export default App