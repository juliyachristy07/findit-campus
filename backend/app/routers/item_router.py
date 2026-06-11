from fastapi import APIRouter

router = APIRouter()

items = []

@router.get("/")
def get_items():
    return items

@router.post("/")
def add_item(item: dict):
    items.append(item)
    return {"message": "Item added", "item": item}