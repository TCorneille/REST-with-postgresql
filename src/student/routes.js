const { Router } = require('express');
const controller = require('./controllers');
const router = Router();


router.get('/', controller.getStudents);
router.get('/:id', controller.getStudentById);
router.post('/', controller.createStudent);
router.patch('/:id', controller.updateStudent);
router.delete('/:id', controller.deleteStudent);


module.exports = router;