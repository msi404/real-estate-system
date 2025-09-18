'use client'

import { For, Show } from '@kudojs/toolbox'
import { create, insertMultiple, search } from '@orama/orama'
import type { FC } from 'react'
import { useEffect, useMemo, useState } from 'react'

import { Icon } from '@/app/_shared/kit/icon'
import {
	Card,
	CardContent,
	Input,
	Separator,
	SidebarTrigger
} from '@/shared/ui'

export const AppHeader: FC = () => {
	const [searchList, setSearchList] = useState([])
	const docs = useMemo(
		() => [
			{
				title: 'محاسبي',
				director: 'برنامج الحساب والجرد والوارد والصادر',
				plot: 'Two friends and fellow magicians become bitter enemies after a sudden tragedy. As they devote themselves to this rivalry, they make sacrifices that bring them fame but with terrible consequences.',
				year: 2006,
				isFavorite: true
			},
			{
				title: 'Big Fish',
				director: 'Tim Burton',
				plot: 'Will Bloom returns home to care for his dying father, who had a penchant for telling unbelievable stories. After he passes away, Will tries to find out if his tales were really true.',
				year: 2004,
				isFavorite: true
			},
			{
				title: "Harry Potter and the Philosopher's Stone",
				director: 'Chris Columbus',
				plot: 'Harry Potter, an eleven-year-old orphan, discovers that he is a wizard and is invited to study at Hogwarts. Even as he escapes a dreary life and enters a world of magic, he finds trouble awaiting him.',
				year: 2001,
				isFavorite: false
			}
		],
		[]
	)

	const searchDB = create({
		schema: {
			title: 'string',
			director: 'string',
			plot: 'string',
			year: 'number',
			isFavorite: 'boolean'
		},
		components: {
			tokenizer: {
				language: 'arabic'
			}
		}
	})

	useEffect(() => {
		insertMultiple(searchDB, docs)
	}, [searchDB])

	const onSearchChange = (text: string) => {
		const searchResult = search(searchDB, {
			term: text,
			exact: true
		})
		if (!text.trim()) {
			return
		} else {
			// eslint-disable-next-line @typescript-eslint/ban-ts-comment
			//@ts-expect-error
			setSearchList(searchResult.hits)
		}
	}

	return (
		<header className="bg-background z-10 sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b px-4">
			<div className="flex items-center justify-center w-1/2 px-12 md:px-0">
				<SidebarTrigger className="-ml-3 m-3 print:hidden" />
				<Separator orientation="vertical" className="mr-2 h-4" />
				<Input
					onChange={(event) => onSearchChange(event.target.value)}
					placeholder="ابحث"
					icon={<Icon name="Search" />}
				/>
				<Show when={searchList.length !== 0}>
					<Card className="absolute w-1/3 top-16 right-24 bg-accent p-5 shadow-2xl">
						<CardContent>
							<ul>
								<For each={searchList}>
									{({ document }) => (
										<>
											<li className="my-4 space-y-3">
												<div className="flex justify-between">
													<h1>
														{
															// eslint-disable-next-line @typescript-eslint/ban-ts-comment
															//@ts-expect-error
															document.title
														}
													</h1>
													<Icon size={25} name="Move3d" />
												</div>
												<div className="flex justify-between">
													<p className=" text-gray-400 text-sm">
														{
															// eslint-disable-next-line @typescript-eslint/ban-ts-comment
															//@ts-expect-error
															document.director
														}
													</p>
													<Icon size={20} name="User" />
												</div>
											</li>
											<Separator />
										</>
									)}
								</For>
							</ul>
						</CardContent>
					</Card>
				</Show>
			</div>
		</header>
	)
}
