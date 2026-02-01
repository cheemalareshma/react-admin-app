
import { Create, SimpleForm, TextInput } from 'react-admin';

 const CategoryEdit = () => (
    <Create>
        <SimpleForm>
            <TextInput source="id" />
            <TextInput source="name" />
        </SimpleForm>
    </Create>
);
export default CategoryEdit;