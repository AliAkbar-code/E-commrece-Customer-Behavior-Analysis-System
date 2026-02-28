import uuid

DATASETS = {}

def save_dataset(df):
    dataset_id = str(uuid.uuid4())
    DATASETS[dataset_id] = df
    return dataset_id

def get_dataset(dataset_id):
    return DATASETS.get(dataset_id)
