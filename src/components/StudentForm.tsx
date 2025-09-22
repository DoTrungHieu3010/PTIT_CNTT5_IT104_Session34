import {
  Button,
  MenuItem,
  Select,
  TextField,
  type SelectChangeEvent,
} from '@mui/material';
import React from 'react';
import type { Student } from '../utils/types';

interface StudentFormProps {
  onSubmit: (student: Student) => void;
  students: Student[]; 
}

type InputChangeEvent = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;
type FormChangeEvent = InputChangeEvent | SelectChangeEvent;

const StudentForm: React.FC<StudentFormProps> = ({ onSubmit, students }) => {
  const [form, setForm] = React.useState<Student>({
    id: '',
    name: '',
    age: 0,
    gender: 'Nam',
    birthday: '',
    hometown: '',
    address: '',
  });

  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleChange = (e: FormChangeEvent) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const validate = (): string | null => {
    if (!form.id.trim()) return 'Mã sinh viên không được để trống';
    if (students.some((s) => s.id === form.id)) return 'Mã sinh viên đã tồn tại';
    if (!form.name.trim()) return 'Tên sinh viên không được để trống';
    if (students.some((s) => s.name === form.name)) return 'Tên sinh viên đã tồn tại';
    if (!form.age || form.age <= 0) return 'Tuổi phải lớn hơn 0';
    if (!form.birthday) return 'Ngày sinh không được để trống';
    if (new Date(form.birthday) > new Date()) return 'Ngày sinh không hợp lệ (tương lai)';
    return null;
  };

  const handleSubmit = () => {
    const error = validate();
    if (error) {
      alert(error);
      return;
    }
    onSubmit(form);

    setForm({
      id: '',
      name: '',
      age: 0,
      gender: 'Nam',
      birthday: '',
      hometown: '',
      address: '',
    });

    inputRef.current?.focus();
  };

  return (
    <div className="w-1/3 p-4 border rounded-xl shadow">
      <h2 className="font-semibold mb-4">Thông Tin Sinh Viên</h2>
      <div className="flex flex-col gap-4">
        <TextField
          label="Mã sinh viên"
          name="id"
          value={form.id}
          onChange={handleChange}
          fullWidth
          inputRef={inputRef}
        />
        <TextField
          label="Tên sinh viên"
          name="name"
          value={form.name}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          label="Tuổi"
          name="age"
          type="number"
          value={form.age}
          onChange={handleChange}
          fullWidth
        />
        <Select name="gender" value={form.gender} onChange={handleChange} fullWidth>
          <MenuItem value="Nam">Nam</MenuItem>
          <MenuItem value="Nữ">Nữ</MenuItem>
        </Select>
        <TextField
          type="date"
          label="Ngày sinh"
          name="birthday"
          value={form.birthday}
          onChange={handleChange}
          fullWidth
          InputLabelProps={{ shrink: true }}
        />
        <TextField
          label="Nơi sinh"
          name="hometown"
          value={form.hometown}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          label="Địa chỉ"
          name="address"
          value={form.address}
          onChange={handleChange}
          fullWidth
        />
        <Button variant="contained" color="primary" onClick={handleSubmit}>
          Submit
        </Button>
      </div>
    </div>
  );
};

export default StudentForm;
