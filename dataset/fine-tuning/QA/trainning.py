from transformers import T5Tokenizer, T5ForConditionalGeneration
import torch

tokenizer = T5Tokenizer.from_pretrained("google-t5/t5-small")
model = T5ForConditionalGeneration.from_pretrained("google-t5/t5-small")

# the following 2 hyperparameters are task-specific
max_source_length = 512
max_target_length = 128

# Suppose we have the following 2 training examples:
# input_sequence_1 = "Although volume upon volume is written to prove slavery a very good thing, we never hear of the man who wishes to take the good of it by being a slave himself."
# output_sequence_1 = "Bien que l’on écrive des volumes sur des volumes pour prouver que l’esclavage est une très bonne chose, nous n’entendons jamais parler de l’homme qui souhaite en prendre le bien en étant lui-même un esclave."

# input_sequence_2 = "When my brother got his pants leg caught on the top of a high fence and hung upside down, weeping and muttering curses because his pants were newly torn and Mother would spank him for sure, no angel was with him."
# output_sequence_2 = "Quand mon frère a eu sa jambe de pantalon coincée sur le haut d’une haute clôture et pendue à l’envers, pleurant et marmonnant des malédictions parce que son pantalon était fraîchement déchiré et que Mère allait le frapper pour sûr, aucun ange n’était avec lui."

input_sequence_1 = "The house is wonderful."
output_sequence_1 = "La maison est magnifique."

input_sequence_2 = "I like to work in NYC."
output_sequence_2 = "J’aime travailler à New York."

# encode the inputs
task_prefix = "translate English to French: "
input_sequences = [input_sequence_1, input_sequence_2]

encoding = tokenizer(
    [task_prefix + sequence for sequence in input_sequences],
    padding="longest",
    max_length=max_source_length,
    truncation=True,
    return_tensors="pt",
)

input_ids, attention_mask = encoding.input_ids, encoding.attention_mask

# encode the targets
target_encoding = tokenizer(
    [output_sequence_1, output_sequence_2],
    padding="longest",
    max_length=max_target_length,
    truncation=True,
    return_tensors="pt",
)
labels = target_encoding.input_ids

# replace padding token id's of the labels by -100 so it's ignored by the loss
labels[labels == tokenizer.pad_token_id] = -100

# forward pass
loss = model(input_ids=input_ids, attention_mask=attention_mask, labels=labels).loss
print(loss.item())