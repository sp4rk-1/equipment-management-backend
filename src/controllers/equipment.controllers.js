import { pool } from '../database.js'

export const createEquipment = async (req, res) => {
  const { equipmentName, equipmentTypeId } = req.body

  const createEquipmentQuery = 'insert into Equipment values (null, ?, ?)'
  const getEquipmentQuery = 'select e.equipmentId, e.equipmentName, ' +
    'et.equipmentDescription from (Equipment e inner join EquipmentType ' +
    'et on e.equipmentTypeId = et.equipmentTypeId) where e.equipmentId = ?'

  try {
    const [rows] = await pool.query(createEquipmentQuery, [equipmentName, equipmentTypeId])

    const [result] = await pool.query(getEquipmentQuery, [rows.insertId])

    if (result.length <= 0) {
      return res.status(404).json({
        message: 'The equipment with the specified ID does not exist.'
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

export const getEquipment = async (req, res) => {
  const getEquipmentQuery = 'select e.equipmentId, e.equipmentName, ' +
    'et.equipmentDescription from (Equipment e inner join EquipmentType ' +
    'et on e.equipmentTypeId = et.equipmentTypeId)'

  try {
    const [rows] = await pool.query(getEquipmentQuery)

    res.json(rows)
  } catch (error) {
    console.log(error.message)

    return res.status(500).json({
      message: error.message
    })
  }
}

export const getEquipmentById = async (req, res) => {
  const getEquipmentQuery = 'select e.equipmentId, e.equipmentName, ' +
    'et.equipmentDescription from (Equipment e inner join EquipmentType ' +
    'et on e.equipmentTypeId = et.equipmentTypeId) where e.equipmentId = ?'

  const id = parseInt(req.params.id)

  try {
    const [rows] = await pool.query(getEquipmentQuery, [id])

    if (rows.length <= 0) {
      return res.status(404).json({
        message: 'The equipment with the specified ID does not exist.'
      })
    }

    res.json(rows[0])
  } catch (error) {
    return res.status(500).json({
      message: error.message
    })
  }
}

export const updateEquipment = async (req, res) => {
  const id = parseInt(req.params.id)

  const { equipmentName, equipmentTypeId } = req.body

  const updateEquipmentQuery = 'update Equipment set equipmentName ' +
  '= ifnull(?, equipmentName), equipmentTypeId = ifnull(?, equipmentTypeId) ' +
  'where equipmentId = ?'

  const updatedEquipmentQuery = 'select e.equipmentId, e.equipmentName, ' +
    'et.equipmentDescription from (Equipment e inner join EquipmentType ' +
    'et on e.equipmentTypeId = et.equipmentTypeId) where e.equipmentId = ?'

  try {
    const [result] = await pool.query(
      updateEquipmentQuery, [equipmentName, equipmentTypeId, id]
    )

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: 'The equipment with the specified ID does not exist.'
      })
    }

    const [rows] = await pool.query(updatedEquipmentQuery, [id])

    // Return an update
    res.json(rows[0])
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: error.message
    })
  }
}

export const deleteEquipment = async (req, res) => {
  const deleteEquipmentQuery = 'delete from Equipment where equipmentId = ?'

  try {
    const [result] = await pool.query(deleteEquipmentQuery, [req.params.id])

    if (result.affectedRows <= 0) {
      return res.status(404).json({
        message: 'The equipment with the specified ID does not exist.'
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
