import { pool } from '../database.js'

export const createUser = async (req, res) => {
  const { userKey, userPaternalSurname, userMaternalSurname, userName, degreeId } = req.body

  const createUserQuery = 'insert into User values (null, ?, ?, ?, ?, ?)'

  try {
    const [rows] = await pool.query(
      createUserQuery,
      [userKey, userPaternalSurname, userMaternalSurname, userName, degreeId]
    )

    res.send({
      userId: rows.insertId,
      userKey,
      userPaternalSurname,
      userMaternalSurname,
      userName,
      degreeId
    })
  } catch (error) {
    console.log(error.message)

    return res.status(500).json({
      message: error.message
    })
  }
}

export const getUsers = async (req, res) => {
  const getUsersQuery = 'select * from User'

  try {
    const [rows] = await pool.query(getUsersQuery)

    res.json(rows)
  } catch (error) {
    console.log(error.message)

    return res.status(500).json({
      message: error.message
    })
  }
}

export const getUser = async (req, res) => {
  const getUserQuery = 'select * from User where userId = ?'

  const id = parseInt(req.params.id)

  try {
    const [rows] = await pool.query(getUserQuery, [id])

    if (rows.length <= 0) {
      return res.status(404).json({
        message: 'The user with the specified ID does not exist.'
      })
    }

    res.json(rows[0])
  } catch (error) {
    return res.status(500).json({
      message: error.message
    })
  }
}

export const updateUser = async (req, res) => {
  const id = parseInt(req.params.id)

  const { userKey, userPaternalSurname, userMaternalSurname, userName, degreeId } = req.body

  const updateUserQuery = 'update User set userKey = ifnull(?, userKey), userPaternalSurname = ifnull(?, userPaternalSurname), userMaternalSurname = ifnull(?, userMaternalSurname), userName = ifnull(?, userName), degreeId = ifnull(?, degreeId) where userId = ?'

  const updatedUserQuery = 'select * from User where userId = ?'

  try {
    const [result] = await pool.query(updateUserQuery, [userKey, userPaternalSurname, userMaternalSurname, userName, degreeId, id])

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: 'The user with the specified ID does not exist.'
      })
    }

    const [rows] = await pool.query(updatedUserQuery, [id])

    // Return an update
    res.json(rows[0])
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: error.message
    })
  }
}

export const deleteUser = async (req, res) => {
  const deleteUserQuery = 'delete from User where userId = ?'

  try {
    const [result] = await pool.query(deleteUserQuery, [req.params.id])

    if (result.affectedRows <= 0) {
      return res.status(404).json({
        message: 'The user with the specified ID does not exist.'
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
