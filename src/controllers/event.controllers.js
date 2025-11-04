import { pool } from '../database.js'

export const createEvent = async (req, res) => {
  const { equipmentId, userId } = req.body

  const createEventQuery = 'insert into Event (equipmentId, userId) values (?, ?)'
  const getEventQuery = 'select * from Event where eventId = ?'

  try {
    const [rows] = await pool.query(createEventQuery, [equipmentId, userId])

    const [result] = await pool.query(getEventQuery, [rows.insertId])

    if (result.length <= 0) {
      return res.status(404).json({
        message: 'The event with the specified ID does not exist.'
      })
    }

    res.json(result[0])
  } catch (error) {
    console.log(error.message)

    return res.status(500).json({
      message: error.message
    })
  }
}

export const getEvents = async (req, res) => {
  const getEventsQuery = 'select ev.eventId, ev.eventLoanDate, ' +
    'ev.eventReturnDate, eq.equipmentId, eq.equipmentName, u.userId, ' +
    'u.userKey, u.userPaternalSurname, u.userMaternalSurname, ' +
    'u.userName from ((Event ev inner join Equipment eq on ' +
    'ev.equipmentId = eq.equipmentId) inner join User u on ev.userId = u.userId)'

  try {
    const [rows] = await pool.query(getEventsQuery)

    res.json(rows)
  } catch (error) {
    console.log(error.message)

    return res.status(500).json({
      message: error.message
    })
  }
}

export const getOngoingEvents = async (req, res) => {
  const getEventsQuery = 'select ev.eventId, ev.eventLoanDate, ' +
    'ev.eventReturnDate, eq.equipmentId, eq.equipmentName, u.userId, ' +
    'u.userKey, u.userPaternalSurname, u.userMaternalSurname, ' +
    'u.userName from ((Event ev inner join Equipment eq on ' +
    'ev.equipmentId = eq.equipmentId) inner join User u on ' +
    'ev.userId = u.userId) where ev.eventLoanDate = ev.eventReturnDate'

  try {
    const [rows] = await pool.query(getEventsQuery)

    res.json(rows)
  } catch (error) {
    console.log(error.message)

    return res.status(500).json({
      message: error.message
    })
  }
}

export const getCompletedEvents = async (req, res) => {
  const getEventsQuery = 'select ev.eventId, ev.eventLoanDate, ' +
    'ev.eventReturnDate, eq.equipmentId, eq.equipmentName, u.userId, ' +
    'u.userKey, u.userPaternalSurname, u.userMaternalSurname, ' +
    'u.userName from ((Event ev inner join Equipment eq on ' +
    'ev.equipmentId = eq.equipmentId) inner join User u on ' +
    'ev.userId = u.userId) where ev.eventReturnDate > ev.eventLoanDate'

  try {
    const [rows] = await pool.query(getEventsQuery)

    res.json(rows)
  } catch (error) {
    console.log(error.message)

    return res.status(500).json({
      message: error.message
    })
  }
}

export const endEvent = async (req, res) => {
  const id = parseInt(req.params.id)

  const endEventQuery = 'update Event set eventReturnDate = ' +
    'current_timestamp where eventId = ?'

  const updatedEventQuery = 'select ev.eventId, ev.eventLoanDate, ' +
    'ev.eventReturnDate, eq.equipmentId, eq.equipmentName, u.userId, ' +
    'u.userKey, u.userPaternalSurname, u.userMaternalSurname, ' +
    'u.userName from ((Event ev inner join Equipment eq on ' +
    'ev.equipmentId = eq.equipmentId) inner join User u on ' +
    'ev.userId = u.userId) where ev.eventId = ?'

  try {
    const [result] = await pool.query(endEventQuery, [id])

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: 'The event with the specified ID does not exist.'
      })
    }

    const [rows] = await pool.query(updatedEventQuery, [id])

    // Return an update
    res.json(rows[0])
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: error.message
    })
  }
}

export const deleteEvent = async (req, res) => {
  const id = parseInt(req.params.id)

  const deleteEventQuery = 'delete from Event where eventId = ?'

  try {
    const [result] = await pool.query(deleteEventQuery, [id])

    if (result.affectedRows <= 0) {
      return res.status(404).json({
        message: 'The event with the specified ID does not exist.'
      })
    }

    // Yes it could delete but it is not returning anything
    res.sendStatus(204)
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: error.message
    })
  }
}
