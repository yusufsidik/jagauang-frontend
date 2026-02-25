// import { Button } from './components/Button'
import { DocumentPlusIcon } from '@heroicons/react/24/solid';
import { Button } from './components/Button';
import { Card } from './components/Card'
import { useState } from 'react'
import Modal from './components/Modal';

function App() {

  const listMonth = [
    {
      value: "1",
      label: "Januari",
    },
    {
      value: "2",
      label: "Februari",
    },
    {
      value: "3",
      label: "Maret",
    },
    {
      value: "4",
      label: "April",
    },
    {
      value: "5",
      label: "Mei",
    },
    {
      value: "6",
      label: "Juni",
    },
    {
      value: "7",
      label: "Juli",
    },
    {
      value: "8",
      label: "Agustus",
    },
    {
      value: "9",
      label: "September",
    },
    {
      value: "10",
      label: "Oktober",
    },
    {
      value: "11",
      label: "November",
    },
    {
      value: "12",
      label: "Desember",
    },
  ];

  const listYear = [
    "2025",
    "2026",
    "2027",
    "2028",
    "2029",
    "2030",
  ];

  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [month, setMonth] = useState((new Date().getMonth() + 1).toString());

  const [showModal, setShowModal] = useState(false);

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setYear(e.target.value);
  }

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setMonth(e.target.value);
  }

  return (
    <section className='max-w-md mx-auto relative h-screen'>
      {showModal && <Modal onClose={() => setShowModal(false)} />}
      <div className='fixed max-w-md top-0 mx-auto w-full bg-yellow-300 border-b-2 border-black'>
        <div className='flex justify-center gap-2'>
          <div className='flex gap-2 py-4 justify-end'>
            <label>
              <span className="text-sm font-semibold"> Pilih Tahun</span>

              <select name="year" id="year" className="mt-0.5 w-full border-2 border-black shadow-[4px_4px_0_0] focus:ring-2 focus:ring-yellow-300 sm:text-sm font-semibold" onChange={handleYearChange} defaultValue={new Date().getFullYear().toString()}>
                {listYear.map((year, index) => (
                  <option key={index} value={year} selected={year === new Date().getFullYear().toString()}>{year}</option>
                ))}
              </select>
            </label>
          </div>

          <div className='flex gap-2 py-4 justify-end'>
            <label>
              <span className="text-sm font-semibold"> Pilih Bulan </span>
              <select name="month" id="month" className="mt-0.5 w-full border-2 border-black shadow-[4px_4px_0_0] focus:ring-2 focus:ring-yellow-300 sm:text-sm font-semibold" onChange={handleMonthChange}>
                {listMonth.map((month, index) => (
                  <option key={index} value={month.value} selected={month.value === (new Date().getMonth() + 1).toString()}>{month.label}</option>
                ))}
              </select>
            </label>
          </div>
        </div>
        <span className="flex items-center py-4">
          <span className="h-px flex-1 bg-linear-to-r from-transparent to-black"></span>
          <span className="shrink-0 px-4 font-semibold">{listMonth[parseInt(month) - 1].label} {year}</span>
          <span className="h-px flex-1 bg-linear-to-l from-transparent to-black"></span>
        </span>
      </div>
      <div className='flex flex-col gap-4 overflow-y-auto mt-42'>
        <Card date='2025-04-01' category='Makan' price={25000} information='Makan siang' />
        <Card date='2025-04-01' category='Makan' price={25000} information='Makan siang' />
        <Card date='2025-04-01' category='Makan' price={25000} information='Makan siang' />
        <Card date='2025-04-01' category='Makan' price={25000} information='Makan siang' />
        <Card date='2025-04-01' category='Makan' price={25000} information='Makan siang' />
        <Card date='2025-04-01' category='Makan' price={25000} information='Makan siang' />
        <Card date='2025-04-01' category='Makan' price={25000} information='Makan siang' />
      </div>
      <div className='fixed bottom-0 bg-white max-w-md mx-auto w-full'>
        <Button onClick={() => setShowModal(!showModal)} className='absolute bottom-4 right-4'><DocumentPlusIcon className='size-8 font-bold' /></Button>
      </div>
    </section>
  )
}

export default App
