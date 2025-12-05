import LOGO from '../../assets/logo.png';
import moment from 'moment';

const Header = () => {
  return (
    <div>
        <div className='flex flex-col items-center justify-center mt-12 space-y-3 mb-7 p-3 md:p-0'>
          <img className='w-[471px] h-[60px]' src={LOGO} alt="" />
          <h2 className='text-[#706F6F] text-base font-medium'>Journalism Without Fear or Favour</h2>
          <p className='text-[#706F6F] text-xl font-medium'>{moment().format('dddd, MMMM D, YYYY')}</p>
        </div>
    </div>
  )
}

export default Header