from bson import ObjectId
from database import collection


def to_doc(item):
    return {
        "id": str(item["_id"]),
        "name": item["name"],
        "email": item["email"],
        "phone": item["phone"],
        "age": item["age"],
        "gender": item["gender"],
        "skills": item["skills"],
        "bio": item["bio"],
        "is_active": item["is_active"],
    }


async def create_item(data: dict):
    result = await collection.insert_one(data)
    item = await collection.find_one({"_id": result.inserted_id})
    return to_doc(item)


async def get_all_items():
    items = []
    cursor = collection.find()
    async for item in cursor:
        items.append(to_doc(item))
    return items


async def get_item(item_id: str):
    item = await collection.find_one({"_id": ObjectId(item_id)})
    if not item:
        return None
    return to_doc(item)


async def update_item(item_id: str, data: dict):
    update_data = {k: v for k, v in data.items() if v is not None}
    if not update_data:
        return None
    await collection.update_one({"_id": ObjectId(item_id)}, {"$set": update_data})
    item = await collection.find_one({"_id": ObjectId(item_id)})
    if not item:
        return None
    return to_doc(item)


async def delete_item(item_id: str):
    result = await collection.delete_one({"_id": ObjectId(item_id)})
    return result.deleted_count > 0
