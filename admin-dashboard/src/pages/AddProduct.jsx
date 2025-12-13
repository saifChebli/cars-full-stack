import { Card, Form, Input, Select, Button, message } from 'antd';
import axios from 'axios';
import { useState, useEffect } from 'react';

const AddProduct = () => {
  const [categories, setCategories] = useState([]);
  const [form] = Form.useForm();


  return (
    <div className='p-8'>
      <h1 className='text-2xl font-bold'>Add Car</h1>
      <Card>
        <Form form={form} onFinish={''} layout="vertical">
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="carModel" label="Car Model" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="year" label="Year" rules={[{ required: true, type: 'number', min: 1900, max: 2025 }]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item name="engineType" label="Engine Type" rules={[{ required: true }]}>
            <Select>
              <Select.Option value="petrol">Petrol</Select.Option>
              <Select.Option value="diesel">Diesel</Select.Option>
              <Select.Option value="hybrid">Hybrid</Select.Option>
              <Select.Option value="electric">Electric</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="kilo" label="Kilometers" rules={[{ required: true, type: 'number', min: 0 }]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item name="color" label="Color" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="horsePower" label="Horse Power" rules={[{ required: true, type: 'number', min: 0 }]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item name="price" label="Price" rules={[{ required: true, type: 'number', min: 0 }]}>
            <Input type="number" />
          </Form.Item>
          {/* <Form.List name="photos" rules={[{ required: true, message: 'At least one photo is required' }]}>
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Form.Item
                    {...restField}
                    name={[name]}
                    rules={[{ required: true, message: 'Photo URL is required' }]}
                    label={`Photo ${name + 1}`}
                  >
                    <Input placeholder="Photo URL" addonAfter={<Button onClick={() => remove(name)}>Remove</Button>} />
                  </Form.Item>
                ))}
                <Form.Item>
                  <Button type="dashed" onClick={() => add()} block>
                    Add Photo
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List> */}
          <Form.Item name="gearbox" label="Gearbox" rules={[{ required: true }]}>
            <Select>
              <Select.Option value="Manuel">Manuel</Select.Option>
              <Select.Option value="Automatic">Automatic</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="category" label="Category" rules={[{ required: true }]}>
            <Select>
                {/* TODO CATEGORIES MAP */}
            </Select>
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">Add Car</Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default AddProduct;