import {
  Create,
  SimpleForm,
  TextInput,
  NumberInput,
  ReferenceInput,
  SelectInput,
} from "react-admin";

const PosterEdit = () => (
  <Create>
    <SimpleForm>
      <TextInput source="id" />
      <ReferenceInput source="category_id" reference="categories">
        <SelectInput optionText="name" />
      </ReferenceInput>
      <NumberInput source="width" />
      <NumberInput source="height" />
      <NumberInput source="price" />
      <TextInput source="thumbnail" />
      <TextInput source="image" />
      <TextInput source="description" multiline />
      <NumberInput source="stock" />
      <NumberInput source="sales" />
    </SimpleForm>
  </Create>
);

export default PosterEdit;
