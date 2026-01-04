// Write your code here
import {useState} from 'react'
import AppointmentItem from '../AppointmentItem'
import './index.css'

const Appointments = () => {
  const [appointmentList, setAppointmentList] = useState([])
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [showStarred, setShowStarred] = useState(false)

  const onChangeTitle = event => {
    setTitle(event.target.value)
  }
  const onChangeDate = event => {
    setDate(event.target.value)
  }
  const onSubmitForm = event => {
    event.preventDefault()
    const newAppointment = {
      id: Date.now(),
      title,
      date,
      isLike: false,
    }
    setAppointmentList(prev => [...prev, newAppointment])
    setTitle('')
    setDate('')
  }

  const onClickLikedItem = () => {
    setShowStarred(prev => !prev)
  }

  const onClickIsLike = id => {
    setAppointmentList(prev =>
      prev.map(eachItem =>
        eachItem.id === id ? {...eachItem, isLike: !eachItem.isLike} : eachItem,
      ),
    )
  }

  const finalizedlist = showStarred
    ? appointmentList.filter(each => each.isLike)
    : appointmentList

  return (
    <div className="bg-container">
      <h1>Add Appointment</h1>
      <div className="card-container">
        <form className="form-container" onSubmit={onSubmitForm}>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            placeholder="Title"
            onChange={onChangeTitle}
          />
          <label htmlFor="date">Date</label>
          <input
            id="date"
            type="date"
            value={date}
            placeholder="Date"
            onChange={onChangeDate}
          />
          <button type="submit">Add</button>
        </form>
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
            alt="appointments"
          />
        </div>
        <hr />
      </div>
      <div className="sub-items">
        <h1>Appointments</h1>
        <button type="button" onClick={onClickLikedItem}>
          Starred
        </button>
      </div>
      <ul>
        {finalizedlist.map(eachItem => (
          <AppointmentItem
            key={eachItem.id}
            appointmentItems={eachItem}
            onClickIsLike={onClickIsLike}
          />
        ))}
      </ul>
    </div>
  )
}
export default Appointments
