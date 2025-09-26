import { createCSVBlob } from '@/app/actions/csvAction';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { selectedReducer, unselectAll } from '@/store/selectedSlice';
import { saveFileDialog } from '@/utils/csv';
import { useTranslations } from 'next-intl';

export function DownloadSelected({ hidden = true }: { hidden: boolean }) {
  const dispatch = useAppDispatch();
  const selectedObj = useAppSelector(selectedReducer);
  const t = useTranslations('DownloadSelected');

  const handleUnselect = () => {
    dispatch(unselectAll());
  };

  const handleDownload = async (ids: number[]) => {
    const getContent = createCSVBlob.bind(null, ids);
    const blob = await getContent();
    const filename = `${ids.length}_best_movies.csv`;
    if (blob) {
      await saveFileDialog(blob, filename);
    }
  };

  const rowStyle = 'flex flex-col grow mt-1.5 float-left justify-center';

  return (
    <details
      open
      data-testid="download-selected"
      className={rowStyle}
      style={{ visibility: hidden ? 'hidden' : 'visible' }}
    >
      <summary>
        {selectedObj.length} {t('itemsSelected')}
      </summary>
      <div className="flex flex-col fixed pl-3">
        <button className="mt-2" title={t('unselect')} onClick={handleUnselect}>
          {t('unselect')}
        </button>

        <button
          className="mt-2"
          title={t('download')}
          onClick={() => handleDownload(selectedObj)}
        >
          {t('download')}
        </button>
      </div>
    </details>
  );
}
