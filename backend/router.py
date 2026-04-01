from fastapi import APIRouter, HTTPException
from model import ItemCreate, ItemUpdate
import service

router = APIRouter(prefix="/api/items")


@router.post("/")
async def create(item: ItemCreate):
    try:
        result = await service.create_item(item.model_dump())
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/")
async def read_all():
    try:
        items = await service.get_all_items()
        return items
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.put("/{item_id}")
async def update(item_id: str, item: ItemUpdate):
    try:
        result = await service.update_item(item_id, item.model_dump())
        if not result:
            raise HTTPException(status_code=404, detail="Item not found")
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/{item_id}")
async def delete(item_id: str):
    try:
        deleted = await service.delete_item(item_id)
        if not deleted:
            raise HTTPException(status_code=404, detail="Item not found")
        return {"message": "Deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
