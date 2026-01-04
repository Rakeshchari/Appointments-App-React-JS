// Write your code here
import {format} from 'date-fns'
import './index.css'

const AppointmentItem = props => {
  const {appointmentItems, onClickIsLike} = props
  const {id, title, date, isLike} = appointmentItems

  const onClickLikedButton = () => {
    onClickIsLike(id)
  }
  const formattedDate = format(new Date(date), 'dd MMMM yyyy, EEEE')

  return (
    <li>
      <div>
        <p>{title}</p>
        <button type="button" data-testid="star" onClick={onClickLikedButton}>
          <img
            src={
              isLike
                ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'
            }
            alt="star"
          />
        </button>
      </div>
      <p>{formattedDate}</p>
    </li>
  )
}
export default AppointmentItem
