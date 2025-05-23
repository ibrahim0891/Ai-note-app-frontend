import { Badge, Chip, Option, Select, Tab, TabPanel, Tabs, TabsHeader } from "@material-tailwind/react";
import useCategory from "../hooks/useCategory";


const CategorySelector = ({ categoryId, setCategoryId, fieldTitle }) => {
    const categoryObjectsList = useCategory()
    return <div>
        {categoryObjectsList && categoryObjectsList.length > 0 ?
            <Select
                label={fieldTitle}
                variant='outlined'
                value={categoryObjectsList.find(cat => cat._id === categoryId)?.name }
                defaultValue={categoryObjectsList[0].name}
                onChange={(e) => {
                    const selectedCategory = categoryObjectsList.find(cat => cat.name === e);
                    if (selectedCategory) {
                        setCategoryId(selectedCategory._id);
                    }
                }}

            >
                {categoryObjectsList?.map((category) => (
                    <Option key={category._id} value={category.name} className="flex items-center justify-between">
                        {category.name}
                        <span className="">
                              {category.noteCount}  
                        </span>
                    </Option>
                ))}
            </Select> 
            : 'Loading...'}
    </div>

}
export default CategorySelector